'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Play,
  Pause,
  SkipForward,
  Repeat,
  Shuffle,
  Volume2,
  MessageSquare,
  ListMusic,
  Clock,
  Eye,
  Maximize,
  Minimize
} from 'lucide-react';
import type { Song } from '../utils/types';
import SongRequestDialog from './SongRequestDialog';
import { useYouTubeInfo } from '../hooks/useYouTubeInfo';
import NowPlayingSkeleton from './NowPlayingSkeleton';

// Dynamic import ReactPlayer
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface NowPlayingProps {
  approvedSongs: Song[];
  userRole: 'host' | 'moderator' | 'participant';
  // Song request props
  newSongUrl: string;
  setNewSongUrl: (url: string) => void;
  newSongMessage: string;
  setNewSongMessage: (message: string) => void;
  newSongRepeat: number;
  setNewSongRepeat: (repeat: number) => void;
  nickname: string;
  setNickname: (nickname: string) => void;
  currentUserNickname?: string;
  onSongSubmit: () => void;
}

export default function NowPlaying({
  approvedSongs,
  userRole,
  newSongUrl,
  setNewSongUrl,
  newSongMessage,
  setNewSongMessage,
  newSongRepeat,
  setNewSongRepeat,
  nickname,
  setNickname,
  currentUserNickname,
  onSongSubmit
}: NowPlayingProps) {
  // Player state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isRepeatMode, setIsRepeatMode] = useState(false);
  const [currentRepeatCount, setCurrentRepeatCount] = useState(0);
  const [isRepeating, setIsRepeating] = useState(false);
  const [lastRepeatTime, setLastRepeatTime] = useState(0);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isDataReady, setIsDataReady] = useState(false);
  const playerRef = useRef<any>(null);

  const currentSong = approvedSongs[currentIndex] || null;

  const { videoInfo, loading: youtubeLoading } = useYouTubeInfo(
    currentSong?.youtube_url
  );

  // Consolidated display data - prioritize YouTube info, fallback to currentSong
  const displayData = useMemo(() => {
    if (!currentSong) return null;

    return {
      title: videoInfo?.title || currentSong.title,
      thumbnail:
        videoInfo?.thumbnail || currentSong.thumbnail || '/placeholder.svg',
      duration: videoInfo?.duration || currentSong.duration || duration || 0,
      channelTitle: videoInfo?.channelTitle,
      viewCount: videoInfo?.viewCount,
      requester: currentSong.requester,
      message: currentSong.message,
      currentTime: currentTime,
      repeatCount: currentRepeatCount,
      originalRepeatCount: currentSong.repeatCount || 1,
      youtube_url: currentSong.youtube_url
    };
  }, [currentSong, videoInfo, duration, currentTime, currentRepeatCount]);

  // Reset to first song when approved songs change
  useEffect(() => {
    if (approvedSongs.length > 0 && currentIndex >= approvedSongs.length) {
      setCurrentIndex(0);
      setIsPlayerReady(false);
    }
  }, [approvedSongs.length, currentIndex]);

  // Initialize repeat count when song changes
  useEffect(() => {
    if (currentSong) {
      setCurrentRepeatCount(currentSong.repeatCount || 1);
      setIsRepeating(false); // Clear repeat state when song changes
      setLastRepeatTime(0); // Reset repeat time tracking
      console.log(
        '🔁 Initialized repeat count:',
        currentSong.repeatCount || 1,
        'for song:',
        currentSong.title
      );
    }
  }, [currentSong?.id]);

  // Determine when everything is ready for user interaction
  useEffect(() => {
    const hasBasicData = currentSong && approvedSongs.length > 0;
    const hasVideoInfo = !youtubeLoading || !!videoInfo;
    const componentReady = !isInitializing;

    const ready = hasBasicData && hasVideoInfo && componentReady;

    if (ready !== isDataReady) {
      console.log('📊 Data ready state changed:', ready);
      console.log(
        '- Has basic data:',
        hasBasicData,
        '(currentSong:',
        !!currentSong,
        'approvedSongs:',
        approvedSongs.length,
        ')'
      );
      console.log(
        '- Has video info:',
        hasVideoInfo,
        '(loading:',
        youtubeLoading,
        'info:',
        !!videoInfo,
        ')'
      );
      console.log(
        '- Component ready:',
        componentReady,
        '(initializing:',
        isInitializing,
        ')'
      );
      setIsDataReady(ready);

      if (ready) {
        console.log('🎉 Everything is ready! Component is now interactive.');
      }
    }
  }, [
    currentSong,
    approvedSongs.length,
    youtubeLoading,
    videoInfo,
    isInitializing,
    isDataReady
  ]);

  // Component initialization delay
  useEffect(() => {
    // Allow some time for component to settle before allowing interaction
    const timer = setTimeout(() => {
      console.log('🚀 Component initialization completed');
      setIsInitializing(false);
    }, 1000); // Allow time for data to settle

    return () => clearTimeout(timer);
  }, []);

  // Player handlers
  const handlePlay = useCallback(() => {
    console.log('🎵 Video play event triggered');
    setIsPlaying(true);

    // Alternative way to clear isRepeating if handleStart doesn't fire
    if (isRepeating) {
      console.log('🔁 Clearing repeat state via handlePlay');
      setTimeout(() => {
        if (isRepeating) {
          console.log('🔁 Force clearing repeat state - decreasing count');
          setCurrentRepeatCount((prev) => prev - 1);
          setIsRepeating(false);
        }
      }, 1000);
    }
  }, [isRepeating]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleEnded = useCallback(() => {
    console.log('🎵 Song ended! Moving to next...', currentSong?.title);

    // Check if repeat mode is enabled and still have repeats left
    if (isRepeatMode && currentRepeatCount > 1) {
      console.log(
        '🔁 Attempting to repeat song:',
        currentSong?.title,
        'Remaining repeats:',
        currentRepeatCount - 1
      );

      // DON'T decrease count yet - only after successful repeat
      // setCurrentRepeatCount((prev) => prev - 1);

      // Reset player and auto-restart (gentle approach)
      console.log('🔄 Repeating song - gentle restart...');
      setIsRepeating(true);
      setLastRepeatTime(Date.now()); // Track when repeat started

      // Pause briefly, then seek and restart
      setIsPlaying(false);

      setTimeout(() => {
        // Reset to start
        if (playerRef.current) {
          try {
            playerRef.current.seekTo(0, 'seconds');
            setCurrentTime(0);
            console.log('✅ Seeked to start successfully');
          } catch (error) {
            console.error('❌ Seek failed:', error);
            // Fallback: just restart without seeking
          }
        }

        console.log('🎵 Restarting playback after seek');

        // Restart playback
        setTimeout(() => {
          setIsPlaying(true);

          // Force clear isRepeating after a reasonable time to prevent stuck state
          setTimeout(() => {
            if (isRepeating) {
              console.log(
                '🔁 Force clearing repeat state after timeout - decreasing count'
              );
              setCurrentRepeatCount((prev) => prev - 1);
              setIsRepeating(false);
            }
          }, 2000); // 2 seconds should be enough for any video to start
        }, 300);
      }, 150);

      return;
    }

    // Move to next song
    const nextIndex = currentIndex + 1;
    if (nextIndex < approvedSongs.length) {
      setIsTransitioning(true);
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
      setIsPlayerReady(false);
      console.log('✅ Changed to next song:', approvedSongs[nextIndex]?.title);

      // Reset repeat count for new song
      const nextSong = approvedSongs[nextIndex];
      if (nextSong) {
        setCurrentRepeatCount(nextSong.repeatCount || 1);
        console.log(
          '🎵 Reset repeat count for auto-next song:',
          nextSong.title,
          'Count:',
          nextSong.repeatCount || 1
        );
      }

      // Auto-play next song after a short delay to ensure player is ready
      setTimeout(() => {
        console.log('🎵 Auto-playing next song');
        setIsPlaying(true);
        setIsTransitioning(false);
      }, 500);
    } else {
      // End of playlist
      console.log('🔚 End of playlist reached');
      setIsPlaying(false);
    }
  }, [
    currentSong,
    currentIndex,
    approvedSongs,
    isRepeatMode,
    currentRepeatCount
  ]);

  const handleProgress = useCallback(
    (state: any) => {
      const newCurrentTime = state.playedSeconds || 0;
      setCurrentTime(newCurrentTime);

      // Fallback: Force next song when very close to end (ONLY if NOT in repeat mode)
      const timeSinceLastRepeat = Date.now() - lastRepeatTime;
      if (
        duration > 0 &&
        newCurrentTime > duration - 2 &&
        newCurrentTime < duration - 1 &&
        isPlaying &&
        !isRepeatMode && // CRITICAL: Don't interfere with repeat mode
        !isRepeating && // Don't interfere if already repeating
        timeSinceLastRepeat > 5000 // Don't trigger within 5 seconds of a repeat
      ) {
        console.log('🕐 Song almost ended, preparing next... (fallback)');
        const nextIndex = currentIndex + 1;
        if (nextIndex < approvedSongs.length) {
          console.log('🎵 Force advancing to next song (fallback)');
          setIsTransitioning(true);
          setCurrentIndex(nextIndex);
          setCurrentTime(0);
          setIsPlayerReady(false);
          // Reset repeat count for new song
          const nextSong = approvedSongs[nextIndex];
          if (nextSong) {
            setCurrentRepeatCount(nextSong.repeatCount || 1);
          }
          // Auto-play next song
          setTimeout(() => {
            setIsPlaying(true);
            setIsTransitioning(false);
          }, 500);
        } else {
          console.log('🔚 End of playlist reached (fallback)');
          setIsPlaying(false);
        }
      }
    },
    [
      duration,
      isPlaying,
      currentIndex,
      approvedSongs,
      isRepeatMode,
      isRepeating,
      lastRepeatTime
    ]
  );

  const handleDuration = useCallback((newDuration: number) => {
    console.log('🎵 Duration loaded:', newDuration);
    setDuration(newDuration);
  }, []);

  const handleError = useCallback(
    (error: any) => {
      console.error('🚨 Player error:', error);

      // Reset repeat states on error
      setIsRepeating(false);
      setIsRepeatMode(false);

      // Try next song on error
      const nextIndex = currentIndex + 1;
      if (nextIndex < approvedSongs.length) {
        console.log('🔄 Moving to next song due to error');
        setCurrentIndex(nextIndex);
        setIsPlayerReady(false);
        setCurrentTime(0);

        // Reset repeat count for new song
        const nextSong = approvedSongs[nextIndex];
        if (nextSong) {
          setCurrentRepeatCount(nextSong.repeatCount || 1);
          console.log('🎵 Error recovery - moving to:', nextSong.title);
        }
      } else {
        console.log('🔚 No more songs, stopping playback');
        setIsPlaying(false);
      }
    },
    [currentIndex, approvedSongs]
  );

  const handleReady = useCallback(() => {
    console.log('🎵 Player ready for:', currentSong?.title);
    setIsPlayerReady(true);

    // Auto-play if was playing before (for song transitions) AND data is ready
    if (isPlaying && isDataReady) {
      console.log('🎵 Auto-starting playback after ready');
      setTimeout(() => {
        setIsPlaying(true);
      }, 100);
    }
  }, [currentSong?.title, isPlaying, isDataReady]);

  const handleStart = useCallback(() => {
    console.log('🎵 Video started playing:', currentSong?.title);
    if (isRepeating) {
      console.log('🔁 Repeat playback confirmed started - decreasing count');
      setCurrentRepeatCount((prev) => prev - 1);
      setIsRepeating(false);
    }
  }, [currentSong?.title, isRepeating]);

  // Auto-start first song when everything is ready (disabled for smooth loading)
  // Users should manually start playback to ensure smooth experience
  useEffect(() => {
    // Disabled auto-play to prevent premature playback during page load
    // if (
    //   approvedSongs.length > 0 &&
    //   currentIndex === 0 &&
    //   !isPlaying &&
    //   isPlayerReady &&
    //   isDataReady
    // ) {
    //   console.log('🎵 Auto-starting first song');
    //   setIsPlaying(true);
    // }
  }, [
    approvedSongs.length,
    currentIndex,
    isPlaying,
    isPlayerReady,
    isDataReady
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Clear any pending timeouts and reset states
      setIsRepeating(false);
      setIsPlaying(false);
      console.log('🧹 Cleaned up NowPlaying component');
    };
  }, []);

  // Control methods
  const togglePlayPause = () => {
    if (!isDataReady) {
      console.log('⏸️ Playback blocked - waiting for data to be ready');
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const skipToNext = () => {
    if (!isDataReady) {
      console.log('⏸️ Skip blocked - waiting for data to be ready');
      return;
    }

    const nextIndex = currentIndex + 1;
    if (nextIndex < approvedSongs.length) {
      const wasPlaying = isPlaying;
      setIsTransitioning(true);
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
      setIsPlayerReady(false);
      setIsDataReady(false); // Will become ready again after song loads

      // Reset repeat count for new song
      const nextSong = approvedSongs[nextIndex];
      if (nextSong) {
        setCurrentRepeatCount(nextSong.repeatCount || 1);
        console.log(
          '🎵 Reset repeat count for next song:',
          nextSong.title,
          'Count:',
          nextSong.repeatCount || 1
        );
      }

      // Maintain playing state when manually skipping
      if (wasPlaying) {
        setTimeout(() => {
          console.log('🎵 Auto-playing after manual skip');
          setIsPlaying(true);
          setIsTransitioning(false);
        }, 500);
      } else {
        setIsTransitioning(false);
      }
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleRepeatMode = () => {
    if (!isDataReady) {
      console.log('⏸️ Repeat toggle blocked - waiting for data to be ready');
      return;
    }

    setIsRepeatMode(!isRepeatMode);
    console.log('🔁 Repeat mode toggled:', !isRepeatMode);

    // Reset repeat count when toggling repeat mode
    if (currentSong) {
      setCurrentRepeatCount(currentSong.repeatCount || 1);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatViewCount = (count: string) => {
    const num = parseInt(count);
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return count;
  };

  // Calculate progress percentage
  const progressPercentage = useMemo(() => {
    if (!displayData?.duration || displayData.duration <= 0) return 0;
    return (displayData.currentTime / displayData.duration) * 100;
  }, [displayData?.currentTime, displayData?.duration]);

  // Show a brief "Ready!" indicator when just became ready
  const [showReadyIndicator, setShowReadyIndicator] = useState(false);
  useEffect(() => {
    if (isDataReady && !showReadyIndicator) {
      setShowReadyIndicator(true);
      console.log('✨ Everything is ready! User can now interact.');

      // Hide the indicator after a short time
      const timer = setTimeout(() => {
        setShowReadyIndicator(false);
      }, 3000); // Show longer so user notices

      return () => clearTimeout(timer);
    }
  }, [isDataReady, showReadyIndicator]);

  // Show skeleton while loading or initializing
  if (!currentSong || !displayData || !isDataReady) {
    return (
      <Card className='hover:shadow-3xl overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-white/30'>
        <CardHeader className='flex items-center justify-between'>
          <CardTitle className='flex items-center text-white'>
            <Volume2 className='mr-2 h-5 w-5 text-purple-400' />
            Đang phát
          </CardTitle>
          <div className='flex items-center space-x-2'>
            <Badge className='animate-pulse border-green-500/30 bg-green-500/20 text-green-300 shadow-lg'>
              <div className='flex items-center'>
                <div className='mr-1 h-2 w-2 rounded-full bg-green-400'></div>
                Live
              </div>
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className='py-8 text-center'>
            <div className='mb-4'>
              <div className='mx-auto h-16 w-16 animate-spin rounded-full border-4 border-purple-400 border-t-transparent'></div>
            </div>
            <div className='space-y-2 text-white/80'>
              <p className='text-lg font-semibold'>Preparing your music...</p>
              <div className='space-y-1 text-sm'>
                {isInitializing && <p>• Initializing player...</p>}
                {!currentSong && <p>• Loading song data...</p>}
                {youtubeLoading && <p>• Fetching video information...</p>}
                {currentSong && !isInitializing && !youtubeLoading && (
                  <p>• Finalizing setup...</p>
                )}
              </div>
              <div className='mt-4 text-xs text-white/60'>
                <p>
                  Please wait while we prepare everything for the best
                  experience
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const queueLength = approvedSongs.length - currentIndex - 1;

  return (
    <Card className='hover:shadow-3xl overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-white/30'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle className='flex items-center text-white'>
          <Volume2 className='mr-2 h-5 w-5 text-purple-400' />
          Đang phát
        </CardTitle>
        <div className='flex items-center space-x-2'>
          <Badge
            className={`border-green-500/30 bg-green-500/20 text-green-300 shadow-lg ${isDataReady ? 'animate-pulse' : 'opacity-50'}`}
          >
            <div className='flex items-center'>
              <div className='mr-1 h-2 w-2 rounded-full bg-green-400'></div>
              {isDataReady ? 'Live' : 'Loading...'}
            </div>
          </Badge>
          {queueLength > 0 && (
            <Badge className='border-purple-500/30 bg-purple-500/20 text-purple-300 shadow-lg'>
              <div className='flex items-center'>
                <ListMusic className='mr-1 h-3 w-3' />
                {queueLength} in queue
              </div>
            </Badge>
          )}
          {isRepeatMode && (
            <Badge className='animate-pulse border-cyan-500/30 bg-cyan-500/20 text-cyan-300 shadow-lg'>
              <div className='flex items-center'>
                <Repeat className='mr-1 h-3 w-3' />
                Repeat {displayData.repeatCount}/
                {displayData.originalRepeatCount}
              </div>
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Video Player Section */}
        <div className='flex w-full gap-4'>
          <div className={`relative aspect-video h-[200px] rounded-xl`}>
            {currentSong && (
              <ReactPlayer
                key={`${currentSong.id}-${currentIndex}`}
                ref={playerRef}
                src={currentSong.youtube_url}
                playing={isPlaying && isDataReady} // Only play when data is ready
                controls={true}
                width='100%'
                height='100%'
                onPlay={handlePlay}
                onPause={handlePause}
                onEnded={handleEnded}
                onProgress={handleProgress}
                onDuration={handleDuration}
                onReady={handleReady}
                onStart={handleStart}
                onError={handleError}
                {...({} as any)} // Type assertion to bypass TypeScript issues
              />
            )}

            {/* Loading Transition Overlay */}
            {(isTransitioning || isRepeating) && (
              <div className='absolute inset-0 z-10 flex items-center justify-center bg-black/50'>
                <div className='text-center text-white'>
                  <div className='mx-auto mb-2 h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent'></div>
                  <p className='text-sm'>
                    {isRepeating ? 'Repeating song...' : 'Loading next song...'}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div>
            <h3 className='line-clamp-2 text-xl font-semibold text-white'>
              {displayData.title}
            </h3>

            {/* YouTube Channel Info */}
            {displayData.channelTitle && (
              <div className='mt-1 flex items-center space-x-4 text-sm text-white/60'>
                <span className='flex items-center'>
                  <span className='text-red-400'>YouTube</span>
                  <span className='mx-2'>•</span>
                  {displayData.channelTitle}
                </span>
                {displayData.viewCount && (
                  <span className='flex items-center'>
                    <Eye className='mr-1 h-3 w-3' />
                    {formatViewCount(displayData.viewCount)} views
                  </span>
                )}
              </div>
            )}

            <p className='mt-1 text-white/60'>
              Yêu cầu bởi{' '}
              <span className='text-purple-300'>{displayData.requester}</span>
            </p>

            {displayData.message && (
              <div className='mt-2 rounded-lg border border-white/10 bg-white/5 p-3'>
                <p className='flex items-center text-sm text-white/80'>
                  <MessageSquare className='mr-2 h-4 w-4 text-cyan-400' />
                  {displayData.message}
                </p>
              </div>
            )}

            
          </div>
        </div>

        {/* Song Info */}
        <div className='space-y-3'>
          {/* Controls */}
          <div className='flex items-center justify-between'>
            {/* Media Controls */}
            <div className='flex items-center space-x-2'>
              {/* Host/Moderator Controls */}
              {(userRole === 'host' || userRole === 'moderator') && (
                <>
                  <Button
                    size='sm'
                    variant='outline'
                    onClick={skipToNext}
                    disabled={queueLength === 0}
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-purple-400/50 hover:bg-white/20 disabled:opacity-50'
                  >
                    <SkipForward className='h-4 w-4' />
                    Skip
                  </Button>
                  <Button
                    size='sm'
                    variant='outline'
                    onClick={toggleRepeatMode}
                    disabled={isRepeating}
                    className={`shadow-lg transition-all duration-200 ${
                      isRepeating
                        ? 'cursor-not-allowed border-gray-500/30 bg-gray-500/20 text-gray-400 opacity-50'
                        : isRepeatMode
                          ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300 hover:border-cyan-400/70 hover:bg-cyan-500/30'
                          : 'border-white/20 bg-white/10 text-white hover:border-cyan-400/50 hover:bg-white/20'
                    }`}
                  >
                    <Repeat
                      className={`mr-1 h-4 w-4 ${isRepeatMode && !isRepeating ? 'animate-pulse' : ''}`}
                    />
                    {isRepeating
                      ? 'Repeating...'
                      : isRepeatMode
                        ? `Repeat (${displayData.repeatCount}/${displayData.originalRepeatCount})`
                        : `Repeat (${displayData.originalRepeatCount})`}
                  </Button>
                </>
              )}
            </div>

            {/* Song Request Dialog - Right side */}
            <div className='ml-auto'>
              <SongRequestDialog
                newSongUrl={newSongUrl}
                setNewSongUrl={setNewSongUrl}
                newSongMessage={newSongMessage}
                setNewSongMessage={setNewSongMessage}
                newSongRepeat={newSongRepeat}
                setNewSongRepeat={setNewSongRepeat}
                nickname={nickname}
                setNickname={setNickname}
                currentUserNickname={currentUserNickname}
                onSubmit={onSongSubmit}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
