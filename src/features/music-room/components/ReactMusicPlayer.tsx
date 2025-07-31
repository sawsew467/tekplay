'use client';

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
  useImperativeHandle
} from 'react';
import dynamic from 'next/dynamic';
import type { Song, CurrentSong } from '../utils/types';

// Dynamic import to avoid SSR issues
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface ReactMusicPlayerProps {
  approvedSongs: Song[];
  onSongChange?: (song: CurrentSong) => void;
  onPlaybackStateChange?: (isPlaying: boolean) => void;
  onProgress?: (
    played: number,
    playedSeconds: number,
    duration: number
  ) => void;
}

export interface ReactMusicPlayerRef {
  play: () => void;
  pause: () => void;
  skipToNext: () => void;
  seekTo: (seconds: number) => void;
  getCurrentSong: () => CurrentSong | null;
  getState: () => {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    queueLength: number;
  };
}

const ReactMusicPlayer = forwardRef<ReactMusicPlayerRef, ReactMusicPlayerProps>(
  ({ approvedSongs, onSongChange, onPlaybackStateChange, onProgress }, ref) => {
    console.log('🚀 ~ approvedSongs:', approvedSongs);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [played, setPlayed] = useState(0);
    const [playedSeconds, setPlayedSeconds] = useState(0);
    const playerRef = useRef<any>(null);

    const currentSong = approvedSongs[currentIndex];
    console.log('🚀 ~ currentSong:', currentSong);

    const handlePlay = useCallback(() => {
      setPlaying(true);
      onPlaybackStateChange?.(true);
    }, [onPlaybackStateChange]);

    const handlePause = useCallback(() => {
      setPlaying(false);
      onPlaybackStateChange?.(false);
    }, [onPlaybackStateChange]);

    const handleEnded = useCallback(() => {
      // Move to next song or repeat if needed
      const song = approvedSongs[currentIndex];
      if (song && song.repeatCount > 1) {
        // Handle repeat
        song.repeatCount--;
        playerRef.current?.seekTo(0);
        setPlaying(true);
      } else {
        // Next song
        const nextIndex = currentIndex + 1;
        if (nextIndex < approvedSongs.length) {
          setCurrentIndex(nextIndex);
          setPlayed(0);
          setPlayedSeconds(0);
        } else {
          // End of playlist
          setPlaying(false);
          onPlaybackStateChange?.(false);
        }
      }
    }, [approvedSongs, currentIndex, onPlaybackStateChange]);

    const handleProgress = useCallback(
      (state: {
        played: number;
        playedSeconds: number;
        loaded: number;
        loadedSeconds: number;
      }) => {
        setPlayed(state.played);
        setPlayedSeconds(state.playedSeconds);
        onProgress?.(state.played, state.playedSeconds, duration);
      },
      [duration, onProgress]
    );

    const handleDuration = useCallback(
      (duration: number) => {
        setDuration(duration);

        // Update current song with duration
        if (currentSong && onSongChange) {
          const updatedSong: CurrentSong = {
            ...currentSong,
            duration,
            currentTime: playedSeconds
          };
          onSongChange(updatedSong);
        }
      },
      [currentSong, playedSeconds, onSongChange]
    );

    const handleReady = useCallback(() => {
      console.log('🎵 ReactPlayer ready for:', currentSong?.title);

      // Notify parent about current song
      if (currentSong && onSongChange) {
        const updatedSong: CurrentSong = {
          ...currentSong,
          duration,
          currentTime: playedSeconds
        };
        onSongChange(updatedSong);
      }
    }, [currentSong, duration, playedSeconds, onSongChange]);

    const handleError = useCallback(
      (error: any) => {
        console.error('🚨 ReactPlayer error:', error);

        // Try next song on error
        const nextIndex = currentIndex + 1;
        if (nextIndex < approvedSongs.length) {
          setCurrentIndex(nextIndex);
        } else {
          setPlaying(false);
          onPlaybackStateChange?.(false);
        }
      },
      [approvedSongs.length, currentIndex, onPlaybackStateChange]
    );

    // Public methods for external control
    const play = useCallback(() => {
      setPlaying(true);
    }, []);

    const pause = useCallback(() => {
      setPlaying(false);
    }, []);

    const skipToNext = useCallback(() => {
      const nextIndex = currentIndex + 1;
      if (nextIndex < approvedSongs.length) {
        setCurrentIndex(nextIndex);
        setPlayed(0);
        setPlayedSeconds(0);
      }
    }, [approvedSongs.length, currentIndex]);

    const seekTo = useCallback((seconds: number) => {
      playerRef.current?.seekTo(seconds, 'seconds');
    }, []);

    // Expose methods to parent using forwardRef
    useImperativeHandle(
      ref,
      () => ({
        play,
        pause,
        skipToNext,
        seekTo,
        getCurrentSong: () =>
          currentSong
            ? ({
                ...currentSong,
                duration,
                currentTime: playedSeconds
              } as CurrentSong)
            : null,
        getState: () => ({
          isPlaying: playing,
          currentTime: playedSeconds,
          duration,
          queueLength: approvedSongs.length - currentIndex - 1
        })
      }),
      [
        play,
        pause,
        skipToNext,
        seekTo,
        currentSong,
        duration,
        playedSeconds,
        playing,
        approvedSongs.length,
        currentIndex
      ]
    );

    // Auto-start playback when songs are loaded
    useEffect(() => {
      if (approvedSongs.length > 0 && currentIndex === 0 && !playing) {
        // Auto-play first song (with user gesture requirement in mind)
        console.log('🎵 Ready to play first song:', approvedSongs[0]?.title);
      }
    }, [approvedSongs, currentIndex, playing]);

    // Update current song when index changes
    useEffect(() => {
      if (currentSong && onSongChange) {
        const updatedSong: CurrentSong = {
          ...currentSong,
          duration,
          currentTime: playedSeconds
        };
        onSongChange(updatedSong);
      }
    }, [currentSong, duration, playedSeconds, onSongChange]);

    if (!currentSong) {
      return null;
    }

    return (
      <div className='react-music-player'>
        <ReactPlayer
          {...({
            ref: playerRef,
            url: currentSong.youtube_url,
            playing: playing,
            controls: false,
            width: '0',
            height: '0',
            style: { display: 'none' },
            onPlay: handlePlay,
            onPause: handlePause,
            onEnded: handleEnded,
            onProgress: handleProgress,
            onDuration: handleDuration,
            onReady: handleReady,
            onError: handleError,
            config: {
              youtube: {
                embedOptions: {
                  host: 'https://www.youtube-nocookie.com'
                }
              }
            }
          } as any)}
        />

        {/* Debug info (remove in production) */}
        {process.env.NODE_ENV === 'development' && (
          <div className='fixed right-4 bottom-4 rounded bg-black/80 p-2 text-xs text-white'>
            <div>Song: {currentSong.title}</div>
            <div>Playing: {playing.toString()}</div>
            <div>Progress: {Math.round(played * 100)}%</div>
            <div>
              Time: {Math.round(playedSeconds)}s / {Math.round(duration)}s
            </div>
            <div>
              Queue: {approvedSongs.length - currentIndex - 1} remaining
            </div>
          </div>
        )}
      </div>
    );
  }
);

ReactMusicPlayer.displayName = 'ReactMusicPlayer';

export default ReactMusicPlayer;
