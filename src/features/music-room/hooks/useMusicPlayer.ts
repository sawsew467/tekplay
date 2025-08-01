import { useEffect, useState, useCallback } from 'react';
import { musicPlayer, type PlaybackState } from '../utils/musicPlayer';
import type { Song } from '../utils/types';

export function useMusicPlayer() {
  const [playbackState, setPlaybackState] = useState<PlaybackState>(
    musicPlayer.getPlaybackState()
  );

  useEffect(() => {
    const unsubscribe = musicPlayer.subscribe((state) => {
      setPlaybackState(state);
    });

    return unsubscribe;
  }, []);

  const loadApprovedPlaylist = useCallback(async (approvedSongs: Song[]) => {
    const currentQueue = musicPlayer.getPlaybackState().queue;

    // Only load if the playlist has actually changed
    if (
      currentQueue.length !== approvedSongs.length ||
      !currentQueue.every((song, index) => song.id === approvedSongs[index]?.id)
    ) {
      console.log('🚀 ~ useMusicPlayer ~ Loading new playlist:', approvedSongs);
      await musicPlayer.loadApprovedPlaylist(approvedSongs);
    }
  }, []);

  const play = useCallback(() => {
    musicPlayer.play();
  }, []);

  const pause = useCallback(() => {
    musicPlayer.pause();
  }, []);

  const stop = useCallback(() => {
    musicPlayer.stop();
  }, []);

  const skipToNext = useCallback(async () => {
    await musicPlayer.skipToNext();
  }, []);

  const seekTo = useCallback((time: number) => {
    musicPlayer.seekTo(time);
  }, []);

  const addToQueue = useCallback(async (song: Song) => {
    await musicPlayer.addToQueue(song);
  }, []);

  const removeFromQueue = useCallback((songId: string) => {
    musicPlayer.removeFromQueue(songId);
  }, []);

  const reorderQueue = useCallback((fromIndex: number, toIndex: number) => {
    musicPlayer.reorderQueue(fromIndex, toIndex);
  }, []);

  const togglePlayPause = useCallback(() => {
    const currentState = musicPlayer.getPlaybackState();
    console.log('🚀 ~ useMusicPlayer ~ currentState:', currentState);
    if (currentState.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [play, pause]);

  return {
    playbackState,
    loadApprovedPlaylist,
    play,
    pause,
    stop,
    skipToNext,
    seekTo,
    addToQueue,
    removeFromQueue,
    reorderQueue,
    togglePlayPause
  };
}
