'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { RoomPage } from '@/features/music-room/components';
import {
  mockSongs,
  mockUsers,
  mockJoinRequests
} from '@/features/music-room/utils/mockData';

interface Room {
  id: string;
  code: string;
  title: string;
  description: string;
  owner: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
  };
  songRequests: any[];
  _count: {
    songRequests: number;
  };
}

export default function RoomCodePage() {
  const params = useParams();
  const roomCode = params.roomCode as string;
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await fetch(`/api/rooms/${roomCode}`);
        const data = await response.json();

        if (response.ok && data.room) {
          setRoom(data.room);
        } else {
          setError('Không tìm thấy phòng nhạc');
        }
      } catch (err) {
        console.error('Error fetching room:', err);
        setError('Có lỗi xảy ra khi tải thông tin phòng');
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [roomCode]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-white text-xl">Đang tải...</div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <div className="text-white text-xl mb-4">{error || 'Không tìm thấy phòng nhạc'}</div>
          <Link href="/" className="text-purple-400 hover:text-purple-300 underline">
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  // Transform room data to match the expected format
  const transformedRoom = {
    id: room.id,
    code: room.code,
    name: room.title,
    description: room.description,
    streamer: {
      id: room.owner.id,
      username: room.owner.username,
      displayName: room.owner.displayName,
      avatarUrl: room.owner.avatarUrl,
      bio: ''
    },
    isLive: true,
    currentSong: null,
    viewerCount: 0,
    createdAt: new Date().toISOString()
  };

  return (
    <RoomPage
      room={transformedRoom}
      songs={mockSongs}
      users={mockUsers}
      joinRequests={mockJoinRequests}
    />
  );
}
