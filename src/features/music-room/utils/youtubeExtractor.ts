// YouTube Audio Extraction Service
// This service handles extracting audio streams from YouTube URLs

export interface YouTubeAudioData {
  audioUrl: string;
  title: string;
  duration: number;
  thumbnail: string;
}

export class YouTubeExtractor {
  private static readonly YOUTUBE_API_BASE =
    'https://www.googleapis.com/youtube/v3';
  private static readonly YOUTUBE_DL_API =
    process.env.NEXT_PUBLIC_YOUTUBE_DL_API || 'http://localhost:3001';

  // Extract video ID from YouTube URL
  static extractVideoId(url: string): string | null {
    const regexes = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];

    for (const regex of regexes) {
      const match = url.match(regex);
      if (match) return match[1];
    }
    return null;
  }

  // Method 1: Using Next.js API route (Built-in)
  static async extractAudioStream(
    youtubeUrl: string
  ): Promise<YouTubeAudioData | null> {
    try {
      const videoId = this.extractVideoId(youtubeUrl);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Call the Next.js API route
      const response = await fetch('/api/extract-audio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: youtubeUrl
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${errorData.error}`
        );
      }

      const data = await response.json();
      return {
        audioUrl: data.audioUrl,
        title: data.title,
        duration: data.duration,
        thumbnail: data.thumbnail
      };
    } catch (error) {
      console.error('Error extracting audio from YouTube:', error);
      return null;
    }
  }

  // Method 1b: Using external backend service (if available)
  static async extractAudioStreamExternal(
    youtubeUrl: string
  ): Promise<YouTubeAudioData | null> {
    try {
      const videoId = this.extractVideoId(youtubeUrl);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Call your external backend service that uses youtube-dl
      const response = await fetch(`${this.YOUTUBE_DL_API}/extract-audio`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: youtubeUrl,
          format: 'mp3' // or 'webm', 'm4a'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        audioUrl: data.audioUrl,
        title: data.title,
        duration: data.duration,
        thumbnail: data.thumbnail
      };
    } catch (error) {
      console.error('Error extracting audio from external service:', error);
      return null;
    }
  }

  // Method 2: Using ytdl-core (Client-side - có thể bị YouTube chặn)
  static async extractAudioStreamClient(
    youtubeUrl: string
  ): Promise<YouTubeAudioData | null> {
    try {
      // This would require ytdl-core package
      // npm install ytdl-core

      // Note: This approach might be blocked by YouTube's CORS policy
      // and is not recommended for production use

      const videoId = this.extractVideoId(youtubeUrl);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Import ytdl-core dynamically (if installed)
      // const ytdl = await import('ytdl-core');
      // const info = await ytdl.getInfo(youtubeUrl);
      // const audioFormats = ytdl.filterFormats(info.formats, 'audioonly');

      // Return the first available audio format
      // return {
      //   audioUrl: audioFormats[0]?.url || '',
      //   title: info.videoDetails.title,
      //   duration: parseInt(info.videoDetails.lengthSeconds),
      //   thumbnail: info.videoDetails.thumbnails[0]?.url || '',
      // };

      console.warn(
        'Client-side extraction not implemented - use backend service instead'
      );
      return null;
    } catch (error) {
      console.error('Error extracting audio from YouTube (client):', error);
      return null;
    }
  }

  // Method 3: Using Invidious API (Free alternative to YouTube API)
  static async extractAudioStreamInvidious(
    youtubeUrl: string
  ): Promise<YouTubeAudioData | null> {
    try {
      const videoId = this.extractVideoId(youtubeUrl);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Use Invidious public instance
      const invidiousInstances = [
        'https://invidious.io',
        'https://yewtu.be',
        'https://invidious.snopyta.org'
      ];

      for (const instance of invidiousInstances) {
        try {
          const response = await fetch(`${instance}/api/v1/videos/${videoId}`);
          if (!response.ok) continue;

          const data = await response.json();

          // Find audio-only format
          const audioFormat = data.adaptiveFormats?.find(
            (format: any) => format.type?.includes('audio') && format.url
          );

          if (audioFormat) {
            return {
              audioUrl: audioFormat.url,
              title: data.title,
              duration: data.lengthSeconds,
              thumbnail: data.videoThumbnails?.[0]?.url || ''
            };
          }
        } catch (err) {
          console.warn(`Failed to use Invidious instance ${instance}:`, err);
          continue;
        }
      }

      throw new Error('No working Invidious instance found');
    } catch (error) {
      console.error('Error extracting audio via Invidious:', error);
      return null;
    }
  }

  // Method 4: Demo with placeholder audio (for testing)
  static async extractAudioStreamDemo(
    youtubeUrl: string
  ): Promise<YouTubeAudioData | null> {
    try {
      const videoId = this.extractVideoId(youtubeUrl);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Return demo audio file
      return {
        audioUrl: '/demo-audio.mp3', // Place a demo MP3 file in public folder
        title: 'Demo Audio Track',
        duration: 180,
        thumbnail: '/placeholder.svg'
      };
    } catch (error) {
      console.error('Error in demo extraction:', error);
      return null;
    }
  }
}
