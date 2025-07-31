import { useState, useEffect, useRef } from 'react';

interface YouTubeVideoInfo {
  title: string;
  thumbnail: string;
  duration: number;
  channelTitle: string;
  viewCount: string;
  publishedAt: string;
}

interface UseYouTubeInfoReturn {
  videoInfo: YouTubeVideoInfo | null;
  loading: boolean;
  error: string | null;
}

// Simple cache to prevent repeated API calls for same URLs
const infoCache = new Map<string, YouTubeVideoInfo>();

export function useYouTubeInfo(url: string | null): UseYouTubeInfoReturn {
  const [videoInfo, setVideoInfo] = useState<YouTubeVideoInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    console.log('🎬 useYouTubeInfo: URL changed to:', url);

    // Cleanup previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (!url) {
      setVideoInfo(null);
      setLoading(false);
      setError(null);
      setCurrentUrl(null);
      return;
    }

    // Check if it's a YouTube URL
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      setVideoInfo(null);
      setLoading(false);
      setError(null);
      setCurrentUrl(null);
      return;
    }

    // Check cache first
    if (infoCache.has(url)) {
      console.log('🎬 Using cached data for:', url);
      const cachedInfo = infoCache.get(url)!;
      setVideoInfo(cachedInfo);
      setLoading(false);
      setError(null);
      setCurrentUrl(url);
      return;
    }

    // If same URL as before, don't refetch (but this should be covered by cache now)
    if (url === currentUrl && videoInfo) {
      console.log('🎬 Same URL, keeping current data');
      return;
    }

    // Only clear previous data if we're starting a new request
    // Don't clear immediately to prevent flicker
    const shouldClearData = url !== currentUrl;

    const fetchVideoInfo = async () => {
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      const requestUrl = url; // Capture URL at start of request
      setLoading(true);
      setError(null);
      setCurrentUrl(requestUrl);

      console.log('🎬 Fetching info for:', requestUrl);

      try {
        const response = await fetch(
          `/api/youtube-info?url=${encodeURIComponent(requestUrl)}`,
          { signal: abortController.signal }
        );

        if (abortController.signal.aborted) {
          console.log('🎬 Request aborted for:', requestUrl);
          return;
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch video info: ${response.status}`);
        }

        const data = await response.json();

        if (data.error) {
          throw new Error(data.error);
        }

        // Only update if this is still the current URL and not aborted
        if (requestUrl === url && !abortController.signal.aborted) {
          console.log('🎬 Successfully fetched info for:', data.title);

          // Cache the result
          infoCache.set(requestUrl, data);

          setVideoInfo(data);
          setCurrentUrl(requestUrl);
        } else {
          console.log('🎬 Discarding outdated response for:', requestUrl);
        }
      } catch (err) {
        if (abortController.signal.aborted) {
          console.log('🎬 Request was aborted');
          return;
        }

        console.error('Failed to fetch YouTube info:', err);
        if (requestUrl === url) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          // Only clear video info if we should clear data
          if (shouldClearData) {
            setVideoInfo(null);
          }
        }
      } finally {
        if (requestUrl === url && !abortController.signal.aborted) {
          setLoading(false);
        }
      }
    };

    // Add small delay before clearing data to prevent flicker
    let clearDataTimer: NodeJS.Timeout | null = null;
    if (shouldClearData && videoInfo) {
      clearDataTimer = setTimeout(() => {
        setVideoInfo(null);
      }, 200);
    }

    fetchVideoInfo();

    return () => {
      if (clearDataTimer) {
        clearTimeout(clearDataTimer);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [url]); // Remove dependencies that would cause unnecessary refetches

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return { videoInfo, loading, error };
}
