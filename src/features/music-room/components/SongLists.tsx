'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check, X, Clock, Music, GripVertical, Play } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Song } from '../utils/types';

interface SongListsProps {
  pendingSongs: Song[];
  approvedSongs: Song[];
  playedSongs: Song[];
  requireApproval: boolean;
  userRole: 'host' | 'moderator' | 'participant';
  onApproveSong: (songId: string) => void;
  onRejectSong: (songId: string) => void;
  onPlayNow?: (song: Song) => void;
  onReorderQueue?: (fromIndex: number, toIndex: number) => void;
}

interface SortableSongItemProps {
  song: Song;
  index: number;
  canModerate: boolean;
  onPlayNow?: (song: Song) => void;
}

function SortableSongItem({
  song,
  index,
  canModerate,
  onPlayNow
}: SortableSongItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: song.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center space-x-4 rounded-lg border border-green-500/20 bg-white/5 p-4 transition-all duration-200 hover:border-green-500/40 hover:bg-green-500/10 ${
        isDragging ? 'z-50 shadow-2xl' : ''
      }`}
    >
      {canModerate && (
        <div
          {...attributes}
          {...listeners}
          className='cursor-grab active:cursor-grabbing'
        >
          <GripVertical className='h-4 w-4 text-white/40 transition-colors duration-200 hover:text-white/70' />
        </div>
      )}
      <div className='flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20 text-sm font-medium text-green-300 transition-colors duration-200 group-hover:bg-green-500/30'>
        {index + 1}
      </div>
      <div className='relative overflow-hidden rounded-lg'>
        <Image
          src={song.thumbnail || '/placeholder.svg'}
          alt={song.title}
          width={64}
          height={64}
          className='h-16 w-16 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105'
        />
        <div className='absolute top-1 right-1 rounded bg-green-500/80 px-1 py-0.5 text-xs text-white backdrop-blur-sm'>
          #{index + 1}
        </div>
      </div>
      <div className='flex-1'>
        <h4 className='font-medium text-white'>{song.title}</h4>
        <p className='text-sm text-white/60'>Bởi {song.requester}</p>
        {song.message && (
          <p className='mt-1 text-sm text-white/80 italic'>
            &quot;{song.message}&quot;
          </p>
        )}
      </div>
      <div className='flex items-center space-x-2'>
        <Badge variant='outline' className='border-white/20 text-white/60'>
          {song.repeatCount}x
        </Badge>
        {onPlayNow && (
          <Button
            size='sm'
            onClick={() => onPlayNow(song)}
            className='border-purple-500/30 bg-purple-500/20 text-purple-300 shadow-lg transition-all duration-200 hover:scale-110 hover:bg-purple-500/30 hover:shadow-purple-500/25'
          >
            <Play className='h-4 w-4' />
          </Button>
        )}
      </div>
    </div>
  );
}

export default function SongLists({
  pendingSongs,
  approvedSongs,
  playedSongs,
  requireApproval,
  userRole,
  onApproveSong,
  onRejectSong,
  onPlayNow,
  onReorderQueue
}: SongListsProps) {
  const canModerate = userRole === 'host' || userRole === 'moderator';

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

    const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id && onReorderQueue) {
      const oldIndex = approvedSongs.findIndex((song) => song.id === active.id);
      const newIndex = approvedSongs.findIndex((song) => song.id === over?.id);
      
      console.log('🚀 Drag end - reordering from', oldIndex, 'to', newIndex);
      onReorderQueue(oldIndex, newIndex);
    }
  };

  return (
    <Card className='flex h-full flex-col border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:shadow-2xl'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle className='flex items-center text-white'>
          <Music className='mr-2 h-5 w-5 text-cyan-400' />
          Danh sách bài hát
        </CardTitle>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col overflow-hidden'>
        <Tabs defaultValue='approved' className='flex h-full w-full flex-col'>
          <TabsList
            className={`w-full rounded-lg border border-white/10 bg-white/10`}
          >
            <TabsTrigger
              value='approved'
              className='text-white data-[state=active]:bg-green-500/20 data-[state=active]:text-green-300'
            >
              Sắp phát ({approvedSongs.length})
            </TabsTrigger>
            {requireApproval && (
              <TabsTrigger
                value='pending'
                className='text-white data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-300'
              >
                Chờ duyệt ({pendingSongs.length})
              </TabsTrigger>
            )}
            <TabsTrigger
              value='played'
              className='text-white data-[state=active]:bg-gray-500/20 data-[state=active]:text-gray-300'
            >
              Đã phát ({playedSongs.length})
            </TabsTrigger>
          </TabsList>

          {requireApproval && (
            <TabsContent
              value='pending'
              className='scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-2'
            >
              {pendingSongs.map((song) => (
                <div
                  key={song.id}
                  className='group flex items-center space-x-4 rounded-lg border border-yellow-500/20 bg-white/5 p-4 transition-all duration-200 hover:border-yellow-500/40 hover:bg-yellow-500/10'
                >
                  <div className='relative overflow-hidden rounded-lg'>
                    <Image
                      src={song.thumbnail || '/placeholder.svg'}
                      alt={song.title}
                      width={64}
                      height={64}
                      className='h-16 w-16 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100'></div>
                  </div>
                  <div className='flex-1'>
                    <h4 className='font-medium text-white'>{song.title}</h4>
                    <p className='text-sm text-white/60'>
                      Bởi {song.requester}
                    </p>
                    {song.message && (
                      <p className='mt-1 text-sm text-white/80 italic'>
                        &quot;{song.message}&quot;
                      </p>
                    )}
                  </div>
                  <div className='flex items-center space-x-2'>
                    <Badge
                      variant='outline'
                      className='border-white/20 text-white/60'
                    >
                      {song.repeatCount}x
                    </Badge>
                    {canModerate && (
                      <>
                        <Button
                          size='sm'
                          onClick={() => onApproveSong(song.id)}
                          className='border-green-500/30 bg-green-500/20 text-green-300 shadow-lg transition-all duration-200 hover:scale-110 hover:bg-green-500/30 hover:shadow-green-500/25'
                        >
                          <Check className='h-4 w-4' />
                        </Button>
                        <Button
                          size='sm'
                          variant='outline'
                          onClick={() => onRejectSong(song.id)}
                          className='border-red-500/30 bg-red-500/20 text-red-300 shadow-lg transition-all duration-200 hover:scale-110 hover:bg-red-500/30 hover:shadow-red-500/25'
                        >
                          <X className='h-4 w-4' />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </TabsContent>
          )}

          <TabsContent
            value='approved'
            className='scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 mt-4 min-h-0 flex-1 overflow-y-auto pr-2'
          >
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={approvedSongs.map((song) => song.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {approvedSongs.map((song, index) => (
                    <SortableSongItem
                      key={song.id}
                      song={song}
                      index={index}
                      canModerate={canModerate}
                      onPlayNow={onPlayNow}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </TabsContent>

          <TabsContent
            value='played'
            className='scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-2'
          >
            {playedSongs.map((song) => (
              <div
                key={song.id}
                className='group flex items-center space-x-4 rounded-lg border border-gray-500/20 bg-white/5 p-4 opacity-60 transition-all duration-200 hover:opacity-80'
              >
                <div className='relative overflow-hidden rounded-lg'>
                  <Image
                    src={song.thumbnail || '/placeholder.svg'}
                    alt={song.title}
                    width={64}
                    height={64}
                    className='h-16 w-16 rounded-lg object-cover grayscale transition-transform duration-300 group-hover:scale-105 group-hover:grayscale-0'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/40 to-transparent'></div>
                </div>
                <div className='flex-1'>
                  <h4 className='font-medium text-white'>{song.title}</h4>
                  <p className='text-sm text-white/60'>Bởi {song.requester}</p>
                  {song.message && (
                    <p className='mt-1 text-sm text-white/80 italic'>
                      &quot;{song.message}&quot;
                    </p>
                  )}
                </div>
                <Badge
                  variant='outline'
                  className='border-white/20 text-white/60'
                >
                  <Clock className='mr-1 h-3 w-3' />
                  Đã phát
                </Badge>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

// Add custom scrollbar styles
const scrollbarStyles = `
  .scrollbar-thin::-webkit-scrollbar {
    width: 4px;
  }
  .scrollbar-track-white\\/5::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
  }
  .scrollbar-thumb-white\\/20::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 2px;
  }
  .scrollbar-thumb-white\\/20::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = scrollbarStyles;
  if (!document.head.querySelector('#song-lists-scrollbar-styles')) {
    style.id = 'song-lists-scrollbar-styles';
    document.head.appendChild(style);
  }
}
