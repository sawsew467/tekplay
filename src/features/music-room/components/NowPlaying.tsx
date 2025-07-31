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
      repeatCount: currentSong.repeatCount || 1,
      youtube_url: currentSong.youtube_url
    };
  }, [currentSong, videoInfo, duration, currentTime]);

  // Reset to first song when approved songs change
  useEffect(() => {
    if (approvedSongs.length > 0 && currentIndex >= approvedSongs.length) {
      setCurrentIndex(0);
      setIsPlayerReady(false);
    }
  }, [approvedSongs.length, currentIndex]);

  // Player handlers
  const handlePlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleEnded = useCallback(() => {
    console.log('🎵 Song ended! Moving to next...', currentSong?.title);

    // Check if need to repeat
    if (currentSong && currentSong.repeatCount > 1) {
      console.log('🔁 Repeating song:', currentSong.title);
      currentSong.repeatCount--;
      playerRef.current?.seekTo(0);
      // Keep playing for repeat
      setIsPlaying(true);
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
  }, [currentSong, currentIndex, approvedSongs]);

  const handleProgress = useCallback(
    (state: any) => {
      const newCurrentTime = state.playedSeconds || 0;
      setCurrentTime(newCurrentTime);

      // Fallback: Force next song when very close to end (in case onEnded doesn't fire)
      if (
        duration > 0 &&
        newCurrentTime > duration - 2 &&
        newCurrentTime < duration - 1 &&
        isPlaying
      ) {
        console.log('🕐 Song almost ended, preparing next...');
        const nextIndex = currentIndex + 1;
        if (nextIndex < approvedSongs.length) {
          console.log('🎵 Force advancing to next song');
          setIsTransitioning(true);
          setCurrentIndex(nextIndex);
          setCurrentTime(0);
          setIsPlayerReady(false);
          // Auto-play next song
          setTimeout(() => {
            setIsPlaying(true);
            setIsTransitioning(false);
          }, 500);
        } else {
          console.log('🔚 End of playlist reached');
          setIsPlaying(false);
        }
      }
    },
    [duration, isPlaying, currentIndex, approvedSongs]
  );

  const handleDuration = useCallback((newDuration: number) => {
    console.log('🎵 Duration loaded:', newDuration);
    setDuration(newDuration);
  }, []);

  const handleError = useCallback(
    (error: any) => {
      console.error('🚨 Player error:', error);
      // Try next song on error
      const nextIndex = currentIndex + 1;
      if (nextIndex < approvedSongs.length) {
        setCurrentIndex(nextIndex);
        setIsPlayerReady(false);
      } else {
        setIsPlaying(false);
      }
    },
    [currentIndex, approvedSongs.length]
  );

  const handleReady = useCallback(() => {
    console.log('🎵 Player ready for:', currentSong?.title);
    setIsPlayerReady(true);

    // Auto-play if was playing before (for song transitions)
    if (isPlaying) {
      console.log('🎵 Auto-starting playback after ready');
      setTimeout(() => {
        setIsPlaying(true);
      }, 100);
    }
  }, [currentSong?.title, isPlaying]);

  // Auto-start first song when list becomes available
  useEffect(() => {
    if (
      approvedSongs.length > 0 &&
      currentIndex === 0 &&
      !isPlaying &&
      isPlayerReady
    ) {
      console.log('🎵 Auto-starting first song');
      setIsPlaying(true);
    }
  }, [approvedSongs.length, currentIndex, isPlaying, isPlayerReady]);

  // Control methods
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const skipToNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < approvedSongs.length) {
      const wasPlaying = isPlaying;
      setIsTransitioning(true);
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
      setIsPlayerReady(false);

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

  // Show skeleton while loading
  if (!currentSong || !displayData) {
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
          <NowPlayingSkeleton />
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
          <Badge className='animate-pulse border-green-500/30 bg-green-500/20 text-green-300 shadow-lg'>
            <div className='flex items-center'>
              <div className='mr-1 h-2 w-2 rounded-full bg-green-400'></div>
              Live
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
                playing={isPlaying}
                controls={true}
                width='100%'
                height='100%'
                onPlay={handlePlay}
                onPause={handlePause}
                onEnded={handleEnded}
                onProgress={handleProgress}
                onDuration={handleDuration}
                onReady={handleReady}
                onError={handleError}
                {...({} as any)} // Type assertion to bypass TypeScript issues
              />
            )}

            {/* Loading Transition Overlay */}
            {isTransitioning && (
              <div className='absolute inset-0 z-10 flex items-center justify-center bg-black/50'>
                <div className='text-center text-white'>
                  <div className='mx-auto mb-2 h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent'></div>
                  <p className='text-sm'>Loading next song...</p>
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
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-cyan-400/50 hover:bg-white/20'
                  >
                    <Repeat className='h-4 w-4' />
                    Repeat ({displayData.repeatCount})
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

      {/* Debug Panel - Development Only */}
      {/* {process.env.NODE_ENV === 'development' && (
        <>
          <div className='fixed bottom-4 left-4 z-50 max-w-xs rounded-lg bg-black/90 p-3 text-sm text-white'>
            <div className='mb-2 font-bold'>🎵 Auto-Play Debug</div>
            <div>Song: {currentSong?.title?.substring(0, 25)}...</div>
            <div>
              Index: {currentIndex} / {approvedSongs.length}
            </div>
            <div>Playing: {isPlaying.toString()}</div>
            <div>Ready: {isPlayerReady.toString()}</div>
            <div>Transitioning: {isTransitioning.toString()}</div>
            <div>Queue: {queueLength} remaining</div>
            <div>
              Time: {Math.round(currentTime)}s / {Math.round(duration)}s
            </div>
          </div>
        </>
      )} */}
    </Card>
  );
}
