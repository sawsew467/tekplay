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
    name: `Phòng nhạc ${roomCode}`,
    host: 'Mock User',
    currentUser: {
      role: 'host' as const,
      nickname: 'Mock User',
    },
    settings: {
      requireApproval: false,
      allowAnonymous: true,
      allowChat: true,
    }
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
