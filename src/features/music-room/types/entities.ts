// Database entity types based on Prisma schema

export interface User {
  id: string;
  username: string;
  email?: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  role: Role;
  createdAt: Date;
}

export interface LiveRoom {
  id: string;
  code: string;
  title?: string;
  description?: string;
  isPublic: boolean;
  requireApproval: boolean;
  status: RoomStatus;
  currentSongId?: string;
  createdAt: Date;
  updatedAt: Date;
  ownerId: string;
  owner: User;
  songRequests: SongRequest[];
  playlistQueue: PlaylistItem[];
  blockedUsers: BlockedUser[];
  participants: RoomParticipant[];
  _count?: {
    songRequests?: number;
    playlistQueue?: number;
    blockedUsers?: number;
    participants?: number;
  };
}

export interface SongRequest {
  id: string;
  youtubeUrl: string;
  youtubeId?: string;
  title?: string;
  duration?: number;
  thumbnail?: string;
  message?: string;
  status: RequestStatus;
  isPinned: boolean;
  requestedAt: Date;
  approvedAt?: Date;
  playedAt?: Date;
  roomId: string;
  room?: LiveRoom;
  requesterId: string;
  requester: User;
  playlistItem?: PlaylistItem;
}

export interface PlaylistItem {
  id: number;
  position: number;
  isCurrent: boolean;
  isPlayed: boolean;
  playedAt?: Date;
  addedAt: Date;
  roomId: string;
  room?: LiveRoom;
  songRequestId: string;
  songRequest: SongRequest;
}

export interface BlockedUser {
  id: string;
  roomId: string;
  userId: string;
  reason?: string;
  blockedAt: Date;
  room?: LiveRoom;
  user: User;
}

export interface RoomParticipant {
  id: string;
  roomId: string;
  userId?: string;
  guestName?: string;
  role: ParticipantRole;
  joinedAt: Date;
  lastActiveAt: Date;
  isOnline: boolean;
  room?: LiveRoom;
  user?: User;
}

export interface UserFeedback {
  id: string;
  userId: string;
  user: User;
  type: FeedbackType;
  message: string;
  context?: string;
  createdAt: Date;
}

// Enums
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum ParticipantRole {
  HOST = 'HOST',
  MODERATOR = 'MODERATOR',
  AUDIENCE = 'AUDIENCE'
}

export enum RoomStatus {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  BANNED = 'BANNED'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  SKIPPED = 'SKIPPED',
  PLAYING = 'PLAYING',
  DONE = 'DONE'
}

export enum FeedbackType {
  BUG = 'BUG',
  SUGGESTION = 'SUGGESTION',
  COMMENT = 'COMMENT'
}
