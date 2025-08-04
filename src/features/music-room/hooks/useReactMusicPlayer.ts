import { useState, useCallback, useRef } from 'react';
import type { Song, CurrentSong } from '../utils/types';

export interface ReactPlayerState {
  currentSong: CurrentSong | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  queue: Song[];
  currentIndex: number;
  queueLength: number;
}

export interface ReactPlayerMethods {
  play: () => void;
  pause: () => void;
  skipToNext: () => void;
  seekTo: (seconds: number) => void;
  loadPlaylist: (songs: Song[]) => void;
  addToQueue: (song: Song) => void;
}

export function useReactMusicPlayer() {
  const [playerState, setPlayerState] = useState<ReactPlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    queue: [],
    currentIndex: 0,
    queueLength: 0
  });

  const playerMethodsRef = useRef<ReactPlayerMethods | null>(null);

  // Register player methods (called from ReactMusicPlayer component)
  const registerPlayerMethods = useCallback((methods: ReactPlayerMethods) => {
    playerMethodsRef.current = methods;
  }, []);

  // Update player state (called from ReactMusicPlayer component)
  const updatePlayerState = useCallback(
    (newState: Partial<ReactPlayerState>) => {
      setPlayerState((prev) => ({ ...prev, ...newState }));
    },
    []
  );

  // External control methods
  const play = useCallback(() => {
    playerMethodsRef.current?.play();
  }, []);

  const pause = useCallback(() => {
    playerMethodsRef.current?.pause();
  }, []);

  const togglePlayPause = useCallback(() => {
    if (playerState.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [playerState.isPlaying, play, pause]);

  const skipToNext = useCallback(() => {
    playerMethodsRef.current?.skipToNext();
  }, []);

  const seekTo = useCallback((seconds: number) => {
    playerMethodsRef.current?.seekTo(seconds);
  }, []);

  const loadPlaylist = useCallback((songs: Song[]) => {
    playerMethodsRef.current?.loadPlaylist(songs);
  }, []);

  const addToQueue = useCallback((song: Song) => {
    playerMethodsRef.current?.addToQueue(song);
  }, []);

  return {
    playerState,

    // Control methods
    play,
    pause,
    togglePlayPause,
    skipToNext,
    seekTo,
    loadPlaylist,
    addToQueue,

    // Methods for ReactMusicPlayer component
    registerPlayerMethods,
    updatePlayerState
  };
}
