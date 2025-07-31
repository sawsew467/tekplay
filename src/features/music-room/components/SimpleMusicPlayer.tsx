'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import type { Song } from '../utils/types';

// Dynamic import ReactPlayer
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface SimpleMusicPlayerProps {
  approvedSongs: Song[];
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  onCurrentSongChange: (
    song: Song | null,
    currentTime: number,
    duration: number
  ) => void;
}

export default function SimpleMusicPlayer({
  approvedSongs,
  isPlaying,
  onPlayingChange,
  onCurrentSongChange
}: SimpleMusicPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const playerRef = useRef<any>(null);

  const currentSong = approvedSongs[currentIndex] || null;

  // Reset to first song when approved songs change
  useEffect(() => {
    if (approvedSongs.length > 0 && currentIndex >= approvedSongs.length) {
      setCurrentIndex(0);
    }
  }, [approvedSongs.length, currentIndex]);

  // Stable callbacks to prevent re-renders
  const handlePlay = useCallback(() => {
    onPlayingChange(true);
  }, [onPlayingChange]);

  const handlePause = useCallback(() => {
    onPlayingChange(false);
  }, [onPlayingChange]);

  const handleEnded = useCallback(() => {
    console.log('🎵 Song ended! Moving to next...', currentSong?.title);

    // Check if need to repeat
    if (currentSong && currentSong.repeatCount > 1) {
      console.log(
        '🔁 Repeating song:',
        currentSong.title,
        'Remaining repeats:',
        currentSong.repeatCount - 1
      );
      // Decrease repeat count and restart
      currentSong.repeatCount--;
      playerRef.current?.seekTo(0);
      return;
    }

    // Move to next song
    const nextIndex = currentIndex + 1;
    console.log(
      '⏭️ Next index:',
      nextIndex,
      'Total songs:',
      approvedSongs.length
    );

    if (nextIndex < approvedSongs.length) {
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
      console.log(
        '✅ Changed to next song:',
        approvedSongs[nextIndex]?.title,
        '- Keeping play state'
      );

      // Force trigger play state after a short delay to ensure new song auto-plays
      setTimeout(() => {
        console.log('🎵 Ensuring play state for next song');
        onPlayingChange(true);
      }, 500);
    } else {
      // End of playlist
      console.log('🔚 End of playlist reached');
      onPlayingChange(false);
    }
  }, [currentSong, currentIndex, approvedSongs.length, onPlayingChange]);

  const handleProgress = useCallback(
    (state: any) => {
      const newCurrentTime = state.playedSeconds || 0;
      setCurrentTime(newCurrentTime);

      // Force next song when very close to end (fallback if onEnded doesn't fire)
      if (
        duration > 0 &&
        newCurrentTime > duration - 2 &&
        newCurrentTime < duration - 1
      ) {
        console.log('🕐 Song almost ended, preparing next...');

        // Auto-advance to next song if playing
        if (isPlaying) {
          const nextIndex = currentIndex + 1;
          if (nextIndex < approvedSongs.length) {
            console.log('🎵 Force advancing to next song');
            setCurrentIndex(nextIndex);
            setCurrentTime(0);
          } else {
            console.log('🔚 End of playlist reached');
            onPlayingChange(false);
          }
        }
      }

      // Update parent with current progress - throttle to every 2 seconds
      if (currentSong && Math.floor(newCurrentTime) % 2 === 0) {
        onCurrentSongChange(currentSong, newCurrentTime, duration);
      }
    },
    [
      currentSong,
      duration,
      onCurrentSongChange,
      isPlaying,
      currentIndex,
      approvedSongs.length,
      onPlayingChange
    ]
  );

  const handleDuration = useCallback(
    (newDuration: number) => {
      setDuration(newDuration);

      // Notify parent when duration is available
      if (currentSong) {
        onCurrentSongChange(currentSong, currentTime, newDuration);
      }
    },
    [currentSong, currentTime, onCurrentSongChange]
  );

  const handleError = useCallback(
    (error: any) => {
      console.error('🚨 Player error:', error);

      // Try next song on error
      const nextIndex = currentIndex + 1;
      if (nextIndex < approvedSongs.length) {
        setCurrentIndex(nextIndex);
      } else {
        onPlayingChange(false);
      }
    },
    [currentIndex, approvedSongs.length, onPlayingChange]
  );

  const handleReady = useCallback(() => {
    console.log(
      '🎵 Player ready for:',
      currentSong?.title,
      'Playing state:',
      isPlaying
    );

    // Auto-play if should be playing
    if (isPlaying && currentSong) {
      console.log('🎵 Auto-starting playback for:', currentSong.title);

      // Multiple attempts to start playback
      setTimeout(() => {
        console.log('🎵 Attempting auto-play...');
        onPlayingChange(true); // Ensure playing state is true
      }, 300);
    }
  }, [currentSong?.title, isPlaying, onPlayingChange]);

  // Public methods (expose via ref if needed)
  const skipToNext = useCallback(() => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < approvedSongs.length) {
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
    }
  }, [currentIndex, approvedSongs.length]);

  // Notify parent when song changes (initial notification)
  useEffect(() => {
    if (currentSong) {
      onCurrentSongChange(currentSong, 0, 0); // Initial notification with zeros
    }
  }, [currentSong?.id, onCurrentSongChange]); // Only when song ID changes

  // Expose methods to parent via window (simple approach)
  useEffect(() => {
    (window as any).musicPlayerControls = {
      skipToNext,
      getCurrentSong: () => currentSong,
      getState: () => ({
        isPlaying,
        currentTime,
        duration,
        queueLength: approvedSongs.length - currentIndex - 1
      })
    };
  }, [
    skipToNext,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    approvedSongs.length,
    currentIndex
  ]);

  if (!currentSong) {
    return (
      <div className='p-4 text-center text-white/60'>
        No approved songs to play
      </div>
    );
  }

  return (
    <div className='simple-music-player'>
      <ReactPlayer
        key={currentSong.id}
        ref={playerRef}
        src={currentSong.youtube_url}
        playing={isPlaying}
        controls={true}
        width='400px'
        height='300px'
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        onProgress={handleProgress}
        onReady={handleReady}
        onError={handleError}
      />

      {/* Debug panel */}
      {process.env.NODE_ENV === 'development' && (
        <div className='fixed right-4 bottom-4 z-50 rounded-lg bg-black/90 p-3 text-sm text-white'>
          <div className='mb-2 font-bold'>🎵 Music Player Debug</div>
          <div>Song: {currentSong.title.substring(0, 30)}...</div>
          <div>URL: {currentSong.youtube_url.substring(0, 40)}...</div>
          <div>Playing: {isPlaying.toString()}</div>
          <div>
            Time: {Math.round(currentTime)}s / {Math.round(duration)}s
          </div>
          <div>
            Index: {currentIndex} / {approvedSongs.length}
          </div>
          <div>Queue: {approvedSongs.length - currentIndex - 1} remaining</div>
          <div className='mt-2'>
            <button
              onClick={skipToNext}
              className='rounded bg-blue-500 px-2 py-1 text-xs'
            >
              Skip Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
