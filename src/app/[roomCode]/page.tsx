'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { RoomPage } from '@/features/music-room/components';
import {
  mockSongs,
  mockUsers,
  mockJoinRequests
} from '@/features/music-room/utils/mockData';

export default function RoomCodePage() {
  const params = useParams();
  const roomCode = params.roomCode as string;

  // Mock room data - no API calls
  const mockRoom = {
    id: 'mock-room',
    code: roomCode,
    name: `Phòng nhạc ${roomCode}`,
    description: 'Mock room for testing UI components',
    streamer: {
      id: 'mock-user',
      username: 'mockuser',
      displayName: 'Mock User',
      avatarUrl: '',
      bio: ''
    },
    isLive: true,
    currentSong: null,
    viewerCount: 5,
    createdAt: new Date().toISOString()
  };

  return (
    <RoomPage
      room={mockRoom}
      songs={mockSongs}
      users={mockUsers}
      joinRequests={mockJoinRequests}
    />
  );
}