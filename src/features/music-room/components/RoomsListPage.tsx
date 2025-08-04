'use client';

import { useState } from 'react';
import { useRoomsQuery } from '../hooks/useRoomsQuery';
import { CreateRoomDialog } from './CreateRoomDialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Music, Lock, Globe } from 'lucide-react';
import { useJoinRoomMutation } from '../hooks/useRoomsMutation';
import { toast } from 'sonner';
import type { LiveRoom } from '../types/entities';

export function RoomsListPage() {
  const [search, setSearch] = useState('');
  const [joinCode, setJoinCode] = useState('');

  const {
    data: rooms,
    isLoading,
    error
  } = useRoomsQuery({
    search: search || undefined,
    isPublic: true
  });

  const joinRoomMutation = useJoinRoomMutation();

  const handleJoinByCode = async () => {
    if (!joinCode.trim()) {
      toast.error('Please enter a room code');
      return;
    }

    try {
      const result = await joinRoomMutation.mutateAsync(
        joinCode.trim().toUpperCase()
      );

      if (result.error) {
        toast.error(result.error);
        return;
      }

      if (result.data) {
        toast.success('Joined room successfully!');
        window.location.href = `/${result.data.code}`;
      }
    } catch (error) {
      toast.error('Failed to join room');
    }
  };

  const handleJoinRoom = (room: LiveRoom) => {
    window.location.href = `/${room.code}`;
  };

  if (error) {
    return (
      <div className='container mx-auto py-8'>
        <div className='text-center text-red-500'>
          Failed to load rooms. Please try again later.
        </div>
      </div>
    );
  }

  return (
    <div className='container mx-auto space-y-8 py-8'>
      {/* Header */}
      <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-3xl font-bold'>Music Rooms</h1>
          <p className='text-muted-foreground'>
            Join existing rooms or create your own music experience
          </p>
        </div>
        <CreateRoomDialog />
      </div>

      {/* Join by Code Section */}
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Music className='h-5 w-5' />
            Join by Room Code
          </CardTitle>
          <CardDescription>
            Have a room code? Enter it below to join directly
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex max-w-md gap-2'>
            <Input
              placeholder='Enter room code (e.g., ABC123)'
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              maxLength={6}
              className='uppercase'
            />
            <Button
              onClick={handleJoinByCode}
              disabled={joinRoomMutation.isPending}
            >
              Join
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className='relative max-w-md'>
        <Search className='text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform' />
        <Input
          placeholder='Search rooms...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='pl-10'
        />
      </div>

      {/* Rooms Grid */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className='flex items-center space-x-2'>
                  <Skeleton className='h-8 w-8 rounded-full' />
                  <div className='flex-1 space-y-1'>
                    <Skeleton className='h-4 w-32' />
                    <Skeleton className='h-3 w-20' />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className='mb-2 h-4 w-full' />
                <Skeleton className='h-4 w-2/3' />
              </CardContent>
            </Card>
          ))
        ) : rooms && rooms.length > 0 ? (
          // Rooms list
          rooms.map((room) => (
            <Card key={room.id} className='transition-shadow hover:shadow-lg'>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center space-x-2'>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={room.owner.avatarUrl || undefined} />
                      <AvatarFallback>
                        {room.owner.displayName?.[0] || room.owner.username[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className='text-lg'>
                        {room.title || 'Untitled Room'}
                      </CardTitle>
                      <CardDescription>
                        by {room.owner.displayName || room.owner.username}
                      </CardDescription>
                    </div>
                  </div>
                  <div className='flex items-center gap-1'>
                    {room.isPublic ? (
                      <Globe className='h-4 w-4 text-green-500' />
                    ) : (
                      <Lock className='h-4 w-4 text-orange-500' />
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  {room.description && (
                    <p className='text-muted-foreground line-clamp-2 text-sm'>
                      {room.description}
                    </p>
                  )}

                  <div className='flex items-center justify-between'>
                    <div className='text-muted-foreground flex items-center gap-4 text-sm'>
                      <div className='flex items-center gap-1'>
                        <Music className='h-4 w-4' />
                        <span>{room._count?.songRequests || 0} songs</span>
                      </div>
                      <Badge
                        variant={
                          room.status === 'ACTIVE' ? 'default' : 'secondary'
                        }
                      >
                        {room.status.toLowerCase()}
                      </Badge>
                    </div>

                    <div className='flex items-center gap-2'>
                      <span className='text-muted-foreground font-mono text-xs'>
                        {room.code}
                      </span>
                      <Button
                        size='sm'
                        onClick={() => handleJoinRoom(room)}
                        disabled={room.status !== 'ACTIVE'}
                      >
                        Join
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          // Empty state
          <div className='col-span-full py-12 text-center'>
            <Music className='text-muted-foreground mx-auto mb-4 h-12 w-12' />
            <h3 className='mb-2 text-lg font-semibold'>No rooms found</h3>
            <p className='text-muted-foreground mb-4'>
              {search
                ? 'Try a different search term'
                : 'Be the first to create a music room!'}
            </p>
            {!search && <CreateRoomDialog />}
          </div>
        )}
      </div>
    </div>
  );
}
