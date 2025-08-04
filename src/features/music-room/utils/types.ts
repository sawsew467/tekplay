export interface Room {
  id: string;
  name: string;
  host: string;
  currentUser: {
    role: 'host' | 'moderator' | 'participant';
    nickname: string;
    avatar?: string;
  };
  settings: RoomSettings;
}

export interface RoomSettings {
  requireApproval: boolean;
  allowAnonymous: boolean;
  allowChat: boolean;
}

export interface Song {
  id: string;
  title: string;
  requester: string;
  thumbnail: string;
  youtube_url: string;
  duration?: number;
  currentTime?: number;
  repeatCount: number;
  message?: string;
  status: 'pending' | 'approved' | 'played';
}

export interface CurrentSong extends Song {
  duration: number;
  currentTime: number;
}

export interface User {
  id: string;
  nickname: string;
  role: 'host' | 'moderator' | 'participant';
  online: boolean;
}

export interface JoinRequest {
  id: string;
  nickname: string;
  avatar?: string;
  requestedAt: Date;
  message?: string;
}
