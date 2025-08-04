import { apiClient } from '@/lib/axios';
import type { ApiResponse, ApiListResponse } from '@/types/api';
import type {
  CreateRoomDto,
  UpdateRoomDto,
  LiveRoom,
  RoomFiltersDto
} from '../types';

export class RoomService {
  private static baseEndpoint = '/rooms';

  // Create a new room
  static async createRoom(data: CreateRoomDto): Promise<ApiResponse<LiveRoom>> {
    try {
      const response = await apiClient.post(this.baseEndpoint, data);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Create room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to create room'
      };
    }
  }

  // Get all rooms with optional filters
  static async getRooms(
    filters: RoomFiltersDto = {}
  ): Promise<ApiListResponse<LiveRoom>> {
    try {
      const params = new URLSearchParams();

      if (filters.search) params.append('search', filters.search);
      if (filters.isPublic !== undefined)
        params.append('isPublic', filters.isPublic.toString());
      if (filters.status) params.append('status', filters.status);
      if (filters.ownerId) params.append('ownerId', filters.ownerId);
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.offset) params.append('offset', filters.offset.toString());

      const response = await apiClient.get(
        `${this.baseEndpoint}?${params.toString()}`
      );

      return { data: response.data || [], error: null };
    } catch (error: any) {
      console.error('Get rooms error:', error);
      return {
        data: [],
        error: error.response?.data?.message || 'Failed to fetch rooms'
      };
    }
  }

  // Get a single room by ID
  static async getRoomById(id: string): Promise<ApiResponse<LiveRoom>> {
    try {
      const response = await apiClient.get(`${this.baseEndpoint}/${id}`);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Get room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to fetch room'
      };
    }
  }

  // Get room by code
  static async getRoomByCode(code: string): Promise<ApiResponse<LiveRoom>> {
    try {
      const response = await apiClient.get(`${this.baseEndpoint}/code/${code}`);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Get room by code error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to fetch room'
      };
    }
  }

  // Update a room
  static async updateRoom(
    id: string,
    data: UpdateRoomDto
  ): Promise<ApiResponse<LiveRoom>> {
    try {
      const response = await apiClient.patch(
        `${this.baseEndpoint}/${id}`,
        data
      );
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Update room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to update room'
      };
    }
  }

  // Delete a room
  static async deleteRoom(id: string): Promise<ApiResponse<boolean>> {
    try {
      await apiClient.delete(`${this.baseEndpoint}/${id}`);
      return { data: true, error: null };
    } catch (error: any) {
      console.error('Delete room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to delete room'
      };
    }
  }

  // Join a room
  static async joinRoom(code: string): Promise<ApiResponse<LiveRoom>> {
    try {
      const response = await apiClient.post(`${this.baseEndpoint}/join`, {
        code
      });
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Join room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to join room'
      };
    }
  }

  // Leave a room
  static async leaveRoom(roomId: string): Promise<ApiResponse<boolean>> {
    try {
      await apiClient.post(`${this.baseEndpoint}/${roomId}/leave`);
      return { data: true, error: null };
    } catch (error: any) {
      console.error('Leave room error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to leave room'
      };
    }
  }

  // Join a room as participant
  static async joinRoomAsParticipant(roomId: string, data: { guestName?: string; role?: string }): Promise<ApiResponse<any>> {
    try {
      const response = await apiClient.post(`${this.baseEndpoint}/${roomId}/participants`, data);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Join room as participant error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to join room'
      };
    }
  }

  // Leave a room as participant
  static async leaveRoomAsParticipant(roomId: string, guestName?: string): Promise<ApiResponse<any>> {
    try {
      const url = guestName 
        ? `${this.baseEndpoint}/${roomId}/participants?guestName=${encodeURIComponent(guestName)}`
        : `${this.baseEndpoint}/${roomId}/participants`;
      const response = await apiClient.delete(url);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Leave room as participant error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to leave room'
      };
    }
  }

  // Get room participants
  static async getRoomParticipants(roomId: string): Promise<ApiResponse<any[]>> {
    try {
      const response = await apiClient.get(`${this.baseEndpoint}/${roomId}/participants`);
      return { data: response.data, error: null };
    } catch (error: any) {
      console.error('Get participants error:', error);
      return {
        data: null,
        error: error.response?.data?.message || 'Failed to fetch participants'
      };
    }
  }
}
