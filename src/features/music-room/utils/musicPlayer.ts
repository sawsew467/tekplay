import type { Song, CurrentSong } from './types';
import { YouTubeExtractor } from './youtubeExtractor';

export interface PlaybackState {
  currentSong: CurrentSong | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  queue: Song[];
  currentIndex: number;
}

export class MusicPlayerService {
  private audioElement: HTMLAudioElement | null = null;
  private playbackState: PlaybackState = {
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    queue: [],
    currentIndex: 0
  };
  private listeners: ((state: PlaybackState) => void)[] = [];

  constructor() {
    this.initializeAudioElement();
  }

  private initializeAudioElement() {
    if (typeof window === 'undefined') return;

    this.audioElement = new Audio();
    this.audioElement.crossOrigin = 'anonymous';

    // Add event listeners
    this.audioElement.addEventListener('loadedmetadata', () => {
      this.playbackState.duration = this.audioElement?.duration || 0;
      this.notifyListeners();
    });

    this.audioElement.addEventListener('timeupdate', () => {
      this.playbackState.currentTime = this.audioElement?.currentTime || 0;
      this.notifyListeners();
    });

    this.audioElement.addEventListener('ended', () => {
      this.handleSongEnd();
    });

    this.audioElement.addEventListener('error', (e) => {
      console.error('Audio error:', e);
      this.handleSongEnd();
    });
  }

  private async handleSongEnd() {
    if (!this.playbackState.currentSong) return;

    // Handle repeat
    if (this.playbackState.currentSong.repeatCount > 1) {
      this.playbackState.currentSong.repeatCount--;
      this.audioElement?.play();
      return;
    }

    // Move current song to played status
    this.markSongAsPlayed(this.playbackState.currentSong.id);

    // Play next song in queue
    await this.playNextSong();
  }

  private markSongAsPlayed(songId: string) {
    // This would typically update the song status in your state management
    // For now, we'll just remove it from the queue
    this.playbackState.queue = this.playbackState.queue.filter(
      (song) => song.id !== songId
    );
  }

  public async loadApprovedPlaylist(approvedSongs: Song[]) {
    this.playbackState.queue = [...approvedSongs];
    this.playbackState.currentIndex = 0;

    if (approvedSongs.length > 0 && !this.playbackState.currentSong) {
      await this.playNextSong();
    } else {
      // Only notify if we're not calling playNextSong (which already notifies)
      this.notifyListeners();
    }
  }

  public async playNextSong() {
    if (this.playbackState.queue.length === 0) {
      this.stop();
      return;
    }

    const nextSong = this.playbackState.queue[0];
    if (!nextSong) {
      this.stop();
      return;
    }

    // Convert Song to CurrentSong
    const currentSong: CurrentSong = {
      ...nextSong,
      duration: 0, // Will be updated when metadata loads
      currentTime: 0
    };

    this.playbackState.currentSong = currentSong;
    this.playbackState.isPlaying = false;
    this.notifyListeners();

    // Load audio source and wait for it to complete
    await this.loadAudioSource(nextSong.youtube_url);
  }

  private async loadAudioSource(youtubeUrl: string) {
    if (!this.audioElement) return;

    console.log('🎵 Loading audio from YouTube URL:', youtubeUrl);

    try {
      // Try different extraction methods in order of preference
      let audioData = null;

      // Method 1: Try Next.js API route first (built-in)
      audioData = await YouTubeExtractor.extractAudioStream(youtubeUrl);

      // Method 1b: Try external backend service if available
      if (!audioData && process.env.NEXT_PUBLIC_YOUTUBE_DL_API) {
        audioData =
          await YouTubeExtractor.extractAudioStreamExternal(youtubeUrl);
      }

      // Method 2: Try Invidious API if backend fails
      if (!audioData) {
        console.log('🔄 Trying Invidious API...');
        audioData =
          await YouTubeExtractor.extractAudioStreamInvidious(youtubeUrl);
      }

      // Method 3: Use demo audio as fallback
      if (!audioData) {
        console.log('🔄 Using demo audio as fallback...');
        audioData = await YouTubeExtractor.extractAudioStreamDemo(youtubeUrl);
      }

      // Fallback to a working demo audio URL if all methods fail
      if (!audioData || !audioData.audioUrl) {
        console.log('🔄 Using hardcoded demo audio as final fallback...');
        audioData = {
          audioUrl: 'https://www.soundjay.com/misc/sounds/beep-07a.mp3',
          title: 'Demo Audio Track',
          duration: 3,
          thumbnail: '/placeholder.svg'
        };
      }

      if (audioData && audioData.audioUrl) {
        try {
          // Load the extracted audio URL
          this.audioElement.src = audioData.audioUrl;
          this.audioElement.load();

          // Update song info with extracted data
          if (this.playbackState.currentSong) {
            this.playbackState.currentSong.title =
              audioData.title || this.playbackState.currentSong.title;
            this.playbackState.currentSong.thumbnail =
              audioData.thumbnail || this.playbackState.currentSong.thumbnail;
            this.playbackState.duration = audioData.duration;
          }

          console.log('✅ Audio loaded successfully:', audioData.title);
          this.notifyListeners();

          // Wait for audio to be ready to play
          return new Promise<void>((resolve, reject) => {
            const onCanPlay = () => {
              this.audioElement?.removeEventListener('canplay', onCanPlay);
              this.audioElement?.removeEventListener('error', onError);
              resolve();
            };

            const onError = (error: Event) => {
              this.audioElement?.removeEventListener('canplay', onCanPlay);
              this.audioElement?.removeEventListener('error', onError);
              console.error('Audio load error:', error);
              reject(new Error('Failed to load audio'));
            };

            this.audioElement?.addEventListener('canplay', onCanPlay);
            this.audioElement?.addEventListener('error', onError);

            // Timeout after 10 seconds
            setTimeout(() => {
              this.audioElement?.removeEventListener('canplay', onCanPlay);
              this.audioElement?.removeEventListener('error', onError);
              resolve(); // Don't reject, just proceed
            }, 10000);
          });
        } catch (loadError) {
          console.error('Error setting audio source:', loadError);
          throw loadError;
        }
      } else {
        throw new Error('Could not extract audio from YouTube URL');
      }
    } catch (error) {
      console.error('❌ Error loading audio:', error);

      // Fallback: simulate with placeholder values
      if (this.playbackState.currentSong) {
        this.playbackState.duration = 180; // 3 minutes default
        this.notifyListeners();
      }
    }
  }

  public play() {
    console.log(
      '🚀 ~ MusicPlayerService ~ play ~ this.playbackState.currentSong:',
      this.playbackState.currentSong
    );
    if (!this.audioElement || !this.playbackState.currentSong) return;

    this.audioElement
      .play()
      .then(() => {
        this.playbackState.isPlaying = true;
        this.notifyListeners();
      })
      .catch((error) => {
        console.error('Play error:', error);
      });
  }

  public pause() {
    if (!this.audioElement) return;

    this.audioElement.pause();
    this.playbackState.isPlaying = false;
    this.notifyListeners();
  }

  public stop() {
    if (!this.audioElement) return;

    this.audioElement.pause();
    this.audioElement.currentTime = 0;
    this.playbackState.isPlaying = false;
    this.playbackState.currentTime = 0;
    this.notifyListeners();
  }

  public seekTo(time: number) {
    if (!this.audioElement) return;

    this.audioElement.currentTime = time;
    this.playbackState.currentTime = time;
    this.notifyListeners();
  }

  public async skipToNext() {
    await this.handleSongEnd();
  }

  public async addToQueue(song: Song) {
    this.playbackState.queue.push(song);

    // If nothing is playing, start playing
    if (!this.playbackState.currentSong) {
      await this.playNextSong();
    }

    this.notifyListeners();
  }

  public removeFromQueue(songId: string) {
    this.playbackState.queue = this.playbackState.queue.filter(
      (song) => song.id !== songId
    );
    this.notifyListeners();
  }

  public reorderQueue(fromIndex: number, toIndex: number) {
    const newQueue = [...this.playbackState.queue];
    const [movedItem] = newQueue.splice(fromIndex, 1);
    newQueue.splice(toIndex, 0, movedItem);

    this.playbackState.queue = newQueue;
    this.notifyListeners();
  }

  public getPlaybackState(): PlaybackState {
    return { ...this.playbackState };
  }

  public subscribe(listener: (state: PlaybackState) => void) {
    this.listeners.push(listener);

    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.getPlaybackState()));
  }

  public destroy() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }
    this.listeners = [];
  }
}

// Singleton instance
export const musicPlayer = new MusicPlayerService();
