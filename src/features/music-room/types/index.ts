// Re-export all types for easy importing
export * from './entities';
export * from './dtos';

// Legacy types for backward compatibility (can be removed once components are updated)
export interface Room {
  id: string;
  name: string;
  host: string;
  currentUser: {
    role: 'host' | 'moderator' | 'participant';
    nickname: string;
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

export interface JoinRequest {
  id: string;
  nickname: string;
  avatar?: string;
  requestedAt: Date;
  message?: string;
}
