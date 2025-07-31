'use client';

import { RoomPage } from '@/features/music-room/components';
import {
  mockRoom,
  mockCurrentSong,
  mockSongs,
  mockUsers,
  mockJoinRequests
} from '@/features/music-room/utils/mockData';

export default function RoomCodePage() {
  return (
    <RoomPage
      room={mockRoom}
      currentSong={mockCurrentSong}
      songs={mockSongs}
      users={mockUsers}
      joinRequests={mockJoinRequests}
    />
  );
}