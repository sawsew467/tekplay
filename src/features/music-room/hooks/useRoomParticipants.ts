import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RoomService } from '../services/room.service';

const ROOM_PARTICIPANTS_QUERY_KEY = 'room-participants';

export function useRoomParticipants(roomId: string) {
  return useQuery({
    queryKey: [ROOM_PARTICIPANTS_QUERY_KEY, roomId],
    queryFn: () => RoomService.getRoomParticipants(roomId),
    select: (data) => data.data || [],
    enabled: !!roomId,
    staleTime: 10000, // 10 seconds
    refetchInterval: 30000 // Refetch every 30 seconds to keep participant list updated
  });
}

export function useJoinRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomId, data }: { roomId: string; data: { guestName?: string; role?: string } }) =>
      RoomService.joinRoomAsParticipant(roomId, data),
    onSuccess: (result, { roomId }) => {
      // Invalidate participants query to refresh the list
      queryClient.invalidateQueries({
        queryKey: [ROOM_PARTICIPANTS_QUERY_KEY, roomId]
      });
      
      // Also invalidate the room query to update counts
      queryClient.invalidateQueries({
        queryKey: ['rooms', 'code']
      });
    }
  });
}

export function useLeaveRoomMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomId, guestName }: { roomId: string; guestName?: string }) =>
      RoomService.leaveRoomAsParticipant(roomId, guestName),
    onSuccess: (result, { roomId }) => {
      // Invalidate participants query to refresh the list
      queryClient.invalidateQueries({
        queryKey: [ROOM_PARTICIPANTS_QUERY_KEY, roomId]
      });
      
      // Also invalidate the room query to update counts
      queryClient.invalidateQueries({
        queryKey: ['rooms', 'code']
      });
    }
  });
}