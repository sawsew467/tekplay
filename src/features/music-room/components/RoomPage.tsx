'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import RoomHeader from './RoomHeader';
import NowPlaying from './NowPlaying';
import SongLists from './SongLists';
import UsersSidebar from './UsersSidebar';
import FeedbackDialog from './FeedbackDialog';
import SimpleMusicPlayer from './SimpleMusicPlayer';
import type {
  Room,
  CurrentSong,
  Song,
  User,
  JoinRequest,
  RoomSettings
} from '../utils/types';

interface RoomPageProps {
  room: Room;
  currentSong: CurrentSong;
  songs: Song[];
  users: User[];
  joinRequests?: JoinRequest[];
}

export default function RoomPage({
  room,
  currentSong: initialCurrentSong,
  songs,
  users,
  joinRequests = []
}: RoomPageProps) {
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

  // Simple music player state
  const [currentSong, setCurrentSong] = useState<CurrentSong>(initialCurrentSong);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerState, setPlayerState] = useState({
    currentTime: 0,
    duration: 0,
    queueLength: 0,
  });

  const [showUsers, setShowUsers] = useState(false);
  const [newSongUrl, setNewSongUrl] = useState('');
  const [newSongMessage, setNewSongMessage] = useState('');
  const [newSongRepeat, setNewSongRepeat] = useState(1);
  const [nickname, setNickname] = useState('');
  const [roomSettings, setRoomSettings] = useState<RoomSettings>(room.settings);
  const [currentJoinRequests, setCurrentJoinRequests] =
    useState<JoinRequest[]>(joinRequests);

  // Filter songs by status - useMemo to prevent unnecessary re-calculations
  const pendingSongs = useMemo(() => songs.filter((song) => song.status === 'pending'), [songs]);
  const approvedSongs = useMemo(() => songs.filter((song) => song.status === 'approved'), [songs]);
  const playedSongs = useMemo(() => songs.filter((song) => song.status === 'played'), [songs]);

  // Simple player handlers - stable callbacks to prevent re-renders
  const handlePlayingChange = useCallback((playing: boolean) => {
    setIsPlaying(playing);
  }, []);

  const handleCurrentSongChange = useCallback((song: Song | null, currentTime: number, duration: number) => {
    if (song) {
      const currentSongData: CurrentSong = {
        ...song,
        currentTime,
        duration,
      };
      setCurrentSong(currentSongData);
    }
    
    setPlayerState({
      currentTime,
      duration,
      queueLength: approvedSongs.length,
    });
  }, [approvedSongs.length]);

  const handleSongSubmit = () => {
    if (!newSongUrl) return;
    // Handle song submission logic
    setNewSongUrl('');
    setNewSongMessage('');
    setNewSongRepeat(1);
  };

  // Player control methods
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const skipToNext = () => {
    // Use global controls exposed by SimpleMusicPlayer
    (window as any).musicPlayerControls?.skipToNext();
  };

  const addToQueue = (song: Song) => {
    // Songs are automatically in queue when approved
    console.log('Song is in approved queue:', song.title);
  };

  const approveSong = (songId: string) => {
    // Find the song in pending list
    const songToApprove = pendingSongs.find(song => song.id === songId);
    if (songToApprove) {
      // Update song status to approved (in real app, this would be an API call)
      songToApprove.status = 'approved';
      
      console.log('Song approved:', songToApprove.title);
      // The ReactMusicPlayer will automatically pick up approved songs
    }
  };

  const rejectSong = (songId: string) => {
    // In real app, this would be an API call to update song status
    console.log('Song rejected:', songId);
  };

  const handleAcceptJoinRequest = (requestId: string) => {
    const request = currentJoinRequests.find((r) => r.id === requestId);
    if (request) {
      // Add user to the room
      // TODO: Call API to accept join request
      setCurrentJoinRequests((prev) => prev.filter((r) => r.id !== requestId));
      console.log('Accepted join request:', request);
    }
  };

  const handleRejectJoinRequest = (requestId: string) => {
    const request = currentJoinRequests.find((r) => r.id === requestId);
    if (request) {
      // TODO: Call API to reject join request
      setCurrentJoinRequests((prev) => prev.filter((r) => r.id !== requestId));
      console.log('Rejected join request:', request);
    }
  };

  const handleAcceptAllJoinRequests = () => {
    // TODO: Call API to accept all join requests
    setCurrentJoinRequests([]);
    console.log('Accepted all join requests');
  };

  const handleRejectAllJoinRequests = () => {
    // TODO: Call API to reject all join requests
    setCurrentJoinRequests([]);
    console.log('Rejected all join requests');
  };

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
        />

        <div className='container mx-auto flex-1 overflow-hidden px-4 py-6'>
          <div className='flex h-full gap-6'>
            {/* Main Content */}
            <div className='flex h-full flex-1 flex-col space-y-6'>
              <NowPlaying
                currentSong={currentSong}
                isPlaying={isPlaying}
                setIsPlaying={togglePlayPause}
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
                onSkip={skipToNext}
                queueLength={playerState.queueLength}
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
        
        {/* SimpleMusicPlayer - Hidden audio player */}
        <SimpleMusicPlayer
          approvedSongs={approvedSongs}
          isPlaying={isPlaying}
          onPlayingChange={handlePlayingChange}
          onCurrentSongChange={handleCurrentSongChange}
        />
      </div>
    </div>
  );
}
