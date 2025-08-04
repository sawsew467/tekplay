'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import RoomHeader from './RoomHeader';
import NowPlaying from './NowPlaying';
import SongLists from './SongLists';
import UsersSidebar from './UsersSidebar';
import FeedbackDialog from './FeedbackDialog';
// import { useMusicPlayer } from '../hooks/useMusicPlayer'; // Removed for demo
import type {
  Room,
  Song,
  User,
  JoinRequest,
  RoomSettings
} from '../utils/types';

interface RoomPageProps {
  room: Room;
  songs: Song[];
  users: User[];
  joinRequests?: JoinRequest[];
  roomId: string;
  roomCode: string;
}

export default function RoomPage({
  room,
  songs,
  users,
  joinRequests = [],
  roomId,
  roomCode
}: RoomPageProps) {
  console.log('🚀 ~ RoomPage ~ room:', room);
  // Inject animation delay styles
  if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
      .animation-delay-0 { animation-delay: 0s; }
      .animation-delay-1000 { animation-delay: 1s; }
      .animation-delay-2000 { animation-delay: 2s; }
      .animation-delay-3000 { animation-delay: 3s; }
      .animation-delay-4000 { animation-delay: 4s; }
      .animation-delay-5000 { animation-delay: 5s; }
    `;
    if (!document.head.querySelector('#room-animations')) {
      style.id = 'room-animations';
      document.head.appendChild(style);
    }
  }

  // Room state
  const [showUsers, setShowUsers] = useState(false);
  const [newSongUrl, setNewSongUrl] = useState('');
  const [newSongMessage, setNewSongMessage] = useState('');
  const [newSongRepeat, setNewSongRepeat] = useState(1);
  const [nickname, setNickname] = useState('');
  const [roomSettings, setRoomSettings] = useState<RoomSettings>(room.settings);
  const [currentJoinRequests, setCurrentJoinRequests] =
    useState<JoinRequest[]>(joinRequests);
  const [localSongs, setLocalSongs] = useState<Song[]>(songs);

  // Update local songs when props change
  useEffect(() => {
    setLocalSongs(songs);
  }, [songs]);

  // Music player hook removed for demo

  // Filter songs by status - useMemo to prevent unnecessary re-calculations
  const pendingSongs = useMemo(
    () => localSongs.filter((song) => song.status === 'pending'),
    [localSongs]
  );
  const approvedSongs = useMemo(
    () => localSongs.filter((song) => song.status === 'approved'),
    [localSongs]
  );
  const playedSongs = useMemo(
    () => localSongs.filter((song) => song.status === 'played'),
    [localSongs]
  );

  // Simplified handlers - no actual functionality, just UI demo
  const handleSongSubmit = () => {
    if (!newSongUrl) return;
    console.log('Song submit demo');
    setNewSongUrl('');
    setNewSongMessage('');
    setNewSongRepeat(1);
  };

  const addToQueue = (song: Song) => {
    console.log('Add to queue demo:', song.title);
  };

  const approveSong = (songId: string) => {
    console.log('Approve song demo:', songId);
  };

  const rejectSong = (songId: string) => {
    console.log('Reject song demo:', songId);
  };

  const handleAcceptJoinRequest = (requestId: string) => {
    console.log('Accept join request demo:', requestId);
  };

  const handleRejectJoinRequest = (requestId: string) => {
    console.log('Reject join request demo:', requestId);
  };

  const handleAcceptAllJoinRequests = () => {
    console.log('Accept all join requests demo');
  };

  const handleRejectAllJoinRequests = () => {
    console.log('Reject all join requests demo');
  };

  const handleReorderQueue = useCallback(
    (fromIndex: number, toIndex: number) => {
      console.log('Reorder queue demo:', fromIndex, '->', toIndex);
    },
    []
  );

  return (
    <div className='flex h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
      {/* Enhanced Animated Background */}
      <div className='pointer-events-none fixed inset-0 overflow-hidden'>
        <div className='absolute -inset-10 opacity-30'>
          <div className='animation-delay-0 absolute top-1/4 left-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-500 mix-blend-multiply blur-xl filter'></div>
          <div className='animation-delay-2000 absolute top-3/4 right-1/4 h-96 w-96 animate-pulse rounded-full bg-cyan-500 mix-blend-multiply blur-xl filter'></div>
          <div className='animation-delay-4000 absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 transform animate-pulse rounded-full bg-pink-500 mix-blend-multiply blur-2xl filter'></div>

          {/* Floating particles */}
          <div className='animation-delay-1000 absolute top-10 left-10 h-2 w-2 animate-bounce rounded-full bg-white/20'></div>
          <div className='animation-delay-3000 absolute top-20 right-20 h-1 w-1 animate-bounce rounded-full bg-white/30'></div>
          <div className='animation-delay-5000 absolute bottom-20 left-20 h-1.5 w-1.5 animate-bounce rounded-full bg-white/25'></div>
          <div className='animation-delay-2000 absolute right-10 bottom-10 h-2 w-2 animate-bounce rounded-full bg-white/20'></div>
        </div>
      </div>

      <div className='relative z-10 flex h-full flex-col'>
        <RoomHeader
          room={room}
          users={users}
          roomSettings={roomSettings}
          setRoomSettings={setRoomSettings}
          showUsers={showUsers}
          setShowUsers={setShowUsers}
          roomId={roomId}
          roomCode={roomCode}
        />

        <div className='container mx-auto flex-1 overflow-hidden px-4 py-6'>
          <div className='flex h-full gap-6'>
            {/* Main Content */}
            <div className='flex h-full flex-1 flex-col space-y-6'>
              <NowPlaying
                approvedSongs={approvedSongs}
                userRole={room.currentUser.role}
                newSongUrl={newSongUrl}
                setNewSongUrl={setNewSongUrl}
                newSongMessage={newSongMessage}
                setNewSongMessage={setNewSongMessage}
                newSongRepeat={newSongRepeat}
                setNewSongRepeat={setNewSongRepeat}
                nickname={nickname}
                setNickname={setNickname}
                currentUserNickname={room.currentUser.nickname}
                onSongSubmit={handleSongSubmit}
              />

              <div className='flex-1 overflow-hidden'>
                <SongLists
                  pendingSongs={pendingSongs}
                  approvedSongs={approvedSongs}
                  playedSongs={playedSongs}
                  requireApproval={roomSettings.requireApproval}
                  userRole={room.currentUser.role}
                  onApproveSong={approveSong}
                  onRejectSong={rejectSong}
                  onPlayNow={addToQueue}
                  onReorderQueue={handleReorderQueue}
                />
              </div>
            </div>

            {/* Sidebar - Users List */}
            <div className='flex max-w-[320px] flex-col'>
              <UsersSidebar
                users={users}
                joinRequests={joinRequests}
                currentUserRole={room.currentUser.role}
                currentUserNickname={room.currentUser.nickname}
                onAcceptJoinRequest={handleAcceptJoinRequest}
                onRejectJoinRequest={handleRejectJoinRequest}
                onAcceptAllJoinRequests={handleAcceptAllJoinRequests}
                onRejectAllJoinRequests={handleRejectAllJoinRequests}
              />
            </div>
          </div>
        </div>

        <FeedbackDialog />
      </div>
    </div>
  );
}
