import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RoomService } from '../services/room.service';
import type { CreateRoomDto, UpdateRoomDto } from '../types';

const ROOMS_QUERY_KEY = 'rooms';

export function useCreateRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRoomDto) => RoomService.createRoom(data),
    onSuccess: () => {
      // Invalidate and refetch rooms list
      queryClient.invalidateQueries({ queryKey: [ROOMS_QUERY_KEY] });
    },
    onError: (error: any) => {
      console.error('Create room mutation error:', error);
    }
  });
}

export function useUpdateRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRoomDto }) =>
      RoomService.updateRoom(id, data),
    onSuccess: (result, variables) => {
      // Invalidate specific room query
      queryClient.invalidateQueries({
        queryKey: [ROOMS_QUERY_KEY, variables.id]
      });
      // Invalidate rooms list
      queryClient.invalidateQueries({ queryKey: [ROOMS_QUERY_KEY] });
    },
    onError: (error: any) => {
      console.error('Update room mutation error:', error);
    }
  });
}

export function useDeleteRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => RoomService.deleteRoom(id),
    onSuccess: (result, roomId) => {
      // Remove specific room from cache
      queryClient.removeQueries({ queryKey: [ROOMS_QUERY_KEY, roomId] });
      // Invalidate rooms list
      queryClient.invalidateQueries({ queryKey: [ROOMS_QUERY_KEY] });
    },
    onError: (error: any) => {
      console.error('Delete room mutation error:', error);
    }
  });
}

export function useJoinRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => RoomService.joinRoom(code),
    onSuccess: () => {
      // Invalidate rooms list to reflect joined rooms
      queryClient.invalidateQueries({ queryKey: [ROOMS_QUERY_KEY] });
    },
    onError: (error: any) => {
      console.error('Join room mutation error:', error);
    }
  });
}

export function useLeaveRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roomId: string) => RoomService.leaveRoom(roomId),
    onSuccess: (result, roomId) => {
      // Invalidate specific room query
      queryClient.invalidateQueries({
        queryKey: [ROOMS_QUERY_KEY, roomId]
      });
      // Invalidate rooms list
      queryClient.invalidateQueries({ queryKey: [ROOMS_QUERY_KEY] });
    },
    onError: (error: any) => {
      console.error('Leave room mutation error:', error);
    }
  });
}
