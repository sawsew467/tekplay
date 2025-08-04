import type { RoomStatus, RequestStatus } from './entities';

// Room DTOs
export interface CreateRoomDto {
  title?: string;
  description?: string;
  isPublic?: boolean;
  requireApproval?: boolean;
}

export interface UpdateRoomDto {
  title?: string;
  description?: string;
  isPublic?: boolean;
  requireApproval?: boolean;
  status?: RoomStatus;
  currentSongId?: string;
}

export interface RoomFiltersDto {
  search?: string;
  isPublic?: boolean;
  status?: RoomStatus;
  ownerId?: string;
  limit?: number;
  offset?: number;
}

// Song Request DTOs
export interface CreateSongRequestDto {
  youtubeUrl: string;
  message?: string;
  roomId: string;
}

export interface UpdateSongRequestDto {
  status?: RequestStatus;
  isPinned?: boolean;
  message?: string;
}

export interface SongRequestFiltersDto {
  roomId?: string;
  status?: RequestStatus;
  requesterId?: string;
  limit?: number;
  offset?: number;
}

// Playlist DTOs
export interface UpdatePlaylistItemDto {
  position?: number;
  isCurrent?: boolean;
  isPlayed?: boolean;
}

export interface ReorderPlaylistDto {
  items: Array<{
    id: number;
    position: number;
  }>;
}

// User Feedback DTOs
export interface CreateFeedbackDto {
  type: 'BUG' | 'SUGGESTION' | 'COMMENT';
  message: string;
  context?: string;
}
