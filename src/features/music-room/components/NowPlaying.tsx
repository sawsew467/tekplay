'use client';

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
  ListMusic
} from 'lucide-react';
import type { CurrentSong } from '../utils/types';
import SongRequestDialog from './SongRequestDialog';

interface NowPlayingProps {
  currentSong: CurrentSong;
  isPlaying: boolean;
  setIsPlaying: () => void;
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
  onSkip?: () => void;
  queueLength?: number;
}

export default function NowPlaying({
  currentSong,
  isPlaying,
  setIsPlaying,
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
  onSongSubmit,
  onSkip,
  queueLength = 0
}: NowPlayingProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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
      <CardContent>
        <div className='flex flex-col gap-6 md:flex-row'>
          <div className='flex-shrink-0'>
            <div className='flex flex-col items-center space-y-3'>
              <div className='group relative overflow-hidden rounded-xl'>
                <Image
                  src={currentSong.thumbnail || '/placeholder.svg'}
                  alt={currentSong.title}
                  width={128}
                  height={128}
                  className='h-32 w-32 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105'
                />
                <div className='absolute inset-0 flex items-center justify-center rounded-xl bg-black/40 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100'>
                  <Button
                    size='sm'
                    variant='ghost'
                    onClick={setIsPlaying}
                    className='text-white shadow-lg transition-all duration-200 hover:scale-110 hover:bg-white/20'
                  >
                    {isPlaying ? (
                      <Pause className='h-6 w-6 drop-shadow-lg' />
                    ) : (
                      <Play className='h-6 w-6 drop-shadow-lg' />
                    )}
                  </Button>
                </div>
                {/* Animated border on hover */}
                <div className='absolute inset-0 rounded-xl border-2 border-purple-400/0 transition-colors duration-300 group-hover:border-purple-400/50'></div>
              </div>
              
              {/* Play/Pause Button below thumbnail */}
              <Button
                onClick={setIsPlaying}
                className={`w-full rounded-xl px-6 py-3 font-semibold shadow-lg transition-all duration-300 ${
                  isPlaying
                    ? 'border-orange-500/30 bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-300 hover:from-orange-500/30 hover:to-red-500/30 hover:shadow-orange-500/25'
                    : 'border-green-500/30 bg-gradient-to-r from-green-500/20 to-cyan-500/20 text-green-300 hover:from-green-500/30 hover:to-cyan-500/30 hover:shadow-green-500/25'
                } hover:scale-105`}
              >
                <div className='flex items-center justify-center space-x-2'>
                  {isPlaying ? (
                    <>
                      <Pause className='h-5 w-5' />
                      <span>Tạm dừng</span>
                    </>
                  ) : (
                    <>
                      <Play className='h-5 w-5' />
                      <span>Phát nhạc</span>
                    </>
                  )}
                </div>
              </Button>
            </div>
          </div>

          <div className='flex-1 space-y-4'>
            <div>
              <h3 className='mb-1 text-xl font-semibold text-white'>
                {currentSong.title}
              </h3>
              <p className='text-white/60'>
                Yêu cầu bởi{' '}
                <span className='text-purple-300'>{currentSong.requester}</span>
              </p>
              {currentSong.message && (
                <div className='mt-2 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-200 hover:border-cyan-400/30 hover:bg-white/10'>
                  <p className='flex items-center text-sm text-white/80'>
                    <MessageSquare className='mr-2 h-4 w-4 animate-pulse text-cyan-400' />
                    {currentSong.message}
                  </p>
                </div>
              )}
            </div>

            <div className='space-y-2'>
              <div className='flex items-center justify-between text-sm text-white/60'>
                <span>{formatTime(currentSong.currentTime)}</span>
                <span>{formatTime(currentSong.duration)}</span>
              </div>
              <div className='relative'>
                <Progress
                  value={(currentSong.currentTime / currentSong.duration) * 100}
                  className='h-2 overflow-hidden rounded-full bg-white/10'
                />
                <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 opacity-30'></div>
              </div>
            </div>

            <div className='flex items-center justify-between'>
              {/* Host/Moderator Controls */}
              {(userRole === 'host' || userRole === 'moderator') && (
                <div className='flex items-center space-x-2'>
                  <Button
                    size='sm'
                    variant='outline'
                    onClick={onSkip}
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-purple-400/50 hover:bg-white/20 hover:text-white hover:shadow-purple-500/25'
                  >
                    <SkipForward className='h-4 w-4' />
                    Skip
                  </Button>
                  <Button
                    size='sm'
                    variant='outline'
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-cyan-400/50 hover:bg-white/20 hover:text-white hover:shadow-cyan-500/25'
                  >
                    <Repeat className='h-4 w-4' />
                    Repeat ({currentSong.repeatCount})
                  </Button>
                  <Button
                    size='sm'
                    variant='outline'
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-pink-400/50 hover:bg-white/20 hover:text-white hover:shadow-pink-500/25'
                  >
                    <Shuffle className='h-4 w-4' />
                  </Button>
                </div>
              )}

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
        </div>
      </CardContent>
    </Card>
  );
}
