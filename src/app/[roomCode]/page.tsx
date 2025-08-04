'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { RoomPage } from '@/features/music-room/components';
import { GuestNameDialog } from '@/features/music-room/components/GuestNameDialog';
import { useRoomByCodeQuery } from '@/features/music-room/hooks/useRoomsQuery';
import { useJoinRoomMutation } from '@/features/music-room/hooks/useRoomParticipants';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, Loader, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function RoomCodePage() {
  const params = useParams();
  const { user, isLoaded: userLoaded } = useUser();
  const roomCode = (params.roomCode as string)?.toUpperCase();

  const [guestName, setGuestName] = useState<string>('');
  const [showGuestDialog, setShowGuestDialog] = useState(false);
  const [hasJoinedRoom, setHasJoinedRoom] = useState(false);

  const {
    data: roomData,
    isLoading: roomLoading,
    error: roomError
  } = useRoomByCodeQuery(roomCode);

  const joinRoomMutation = useJoinRoomMutation();

  // Check for existing guest name in localStorage
  useEffect(() => {
    if (userLoaded && !user) {
      const savedGuestName = localStorage.getItem('guest_name');
      const timestamp = localStorage.getItem('guest_name_timestamp');

      // Check if guest name is still valid (not older than 24 hours)
      if (savedGuestName && timestamp) {
        const age = Date.now() - parseInt(timestamp);
        if (age < 24 * 60 * 60 * 1000) {
          // 24 hours
          setGuestName(savedGuestName);
        } else {
          // Clear expired guest name
          localStorage.removeItem('guest_name');
          localStorage.removeItem('guest_name_timestamp');
          setShowGuestDialog(true);
        }
      } else {
        setShowGuestDialog(true);
      }
    }
  }, [user, userLoaded]);

  const handleGuestNameSubmit = (name: string) => {
    setGuestName(name);
    setShowGuestDialog(false);
  };

  // Auto-join room when user data is ready
  useEffect(() => {
    if (!roomData || hasJoinedRoom || joinRoomMutation.isPending) return;

    const shouldJoin = (user && userLoaded) || (!user && guestName);
    
    if (shouldJoin) {
      const joinData = user ? {} : { guestName };
      
      joinRoomMutation.mutate(
        { roomId: roomData.id, data: joinData },
        {
          onSuccess: () => {
            setHasJoinedRoom(true);
          },
          onError: (error) => {
            console.error('Failed to join room:', error);
          }
        }
      );
    }
  }, [roomData, user, userLoaded, guestName, hasJoinedRoom, joinRoomMutation]);

  // Loading state
  if (!userLoaded || roomLoading) {
    return (
      <div className='flex h-screen flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
        <div className='flex flex-1 items-center justify-center'>
          <Loader />
        </div>
      </div>
    );
  }

  // Error state
  if (roomError || !roomData) {
    return (
      <div className='flex h-screen flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
        <div className='flex flex-1 items-center justify-center'>
          <Card className='w-full max-w-md border-white/20 bg-white/10 backdrop-blur-xl'>
            <CardContent className='p-6 text-center'>
              <AlertTriangle className='mx-auto mb-4 h-12 w-12 text-red-400' />
              <h2 className='mb-2 text-xl font-semibold text-white'>
                Không tìm thấy phòng
              </h2>
              <p className='mb-4 text-white/70'>
                Phòng với mã &ldquo;{roomCode}&rdquo; không tồn tại hoặc đã bị
                xóa.
              </p>
              <div className='flex gap-2'>
                <Button asChild variant='outline' className='flex-1'>
                  <Link href='/app'>Tạo phòng mới</Link>
                </Button>
                <Button asChild className='flex-1'>
                  <Link href='/dashboard/rooms'>Xem danh sách phòng</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show guest name dialog if not authenticated and no guest name
  if (!user && !guestName) {
    return (
      <>
        <div className='flex h-screen flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
          <div className='flex flex-1 items-center justify-center'>
            <Card className='w-full max-w-md border-white/20 bg-white/10 backdrop-blur-xl'>
              <CardContent className='p-6 text-center'>
                <Music className='mx-auto mb-4 h-12 w-12 text-purple-400' />
                <h2 className='mb-2 text-xl font-semibold text-white'>
                  {roomData.title || `Phòng ${roomCode}`}
                </h2>
                <p className='mb-4 text-white/70'>
                  Đang chuẩn bị để bạn tham gia...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        <GuestNameDialog
          open={showGuestDialog}
          onSubmit={handleGuestNameSubmit}
          roomTitle={roomData.title}
        />
      </>
    );
  }

  // Transform room data to match component interface
  const transformedRoom = {
    id: roomData.id,
    name: roomData.title || `Phòng ${roomCode}`,
    host: roomData.owner.displayName || roomData.owner.username,
    currentUser: {
      role:
        user?.id === roomData.ownerId
          ? ('host' as const)
          : ('participant' as const),
      nickname: user ? user.firstName || user.username || 'User' : guestName,
      avatar: user?.imageUrl
    },
    settings: {
      requireApproval: roomData.requireApproval,
      allowAnonymous: !roomData.requireApproval,
      allowChat: true
    }
  };

  // Transform songs data from room
  const transformedSongs =
    roomData.songRequests?.map((request) => ({
      id: request.id,
      title: request.title || 'Unknown Song',
      requester: request.requester.displayName || request.requester.username,
      thumbnail: request.thumbnail || '',
      youtube_url: request.youtubeUrl,
      duration: request.duration,
      currentTime: 0,
      repeatCount: 1,
      message: request.message,
      status: request.status.toLowerCase() as 'pending' | 'approved' | 'played'
    })) || [];

  // Transform participants data from room
  const participants = roomData.participants?.map((participant) => ({
    id: participant.userId || participant.id,
    nickname: participant.user?.displayName || participant.user?.username || participant.guestName || 'Anonymous',
    role: participant.role.toLowerCase() as 'host' | 'moderator' | 'participant',
    online: participant.isOnline,
    avatar: participant.user?.avatarUrl
  })) || [];

  // Add current user if they haven't joined yet (for display purposes)
  const currentUserInList = participants.find(p => 
    (user && p.id === user.id) || (!user && p.nickname === guestName)
  );

  const displayUsers = currentUserInList ? participants : [
    ...participants,
    {
      id: user?.id || 'guest',
      nickname: user ? (user.firstName || user.username || 'User') : guestName,
      role: user?.id === roomData.ownerId ? 'host' as const : 'participant' as const,
      online: true,
      avatar: user?.imageUrl
    }
  ];

  return (
    <RoomPage
      room={transformedRoom}
      songs={transformedSongs}
      users={displayUsers}
      joinRequests={[]} // Can be enhanced later
      roomId={roomData.id}
      roomCode={roomCode}
    />
  );
}
