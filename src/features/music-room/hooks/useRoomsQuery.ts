import { useQuery } from '@tanstack/react-query';
import { RoomService } from '../services/room.service';
import type { RoomFiltersDto } from '../types';

const ROOMS_QUERY_KEY = 'rooms';

export function useRoomsQuery(filters: RoomFiltersDto = {}) {
  return useQuery({
    queryKey: [ROOMS_QUERY_KEY, filters],
    queryFn: () => RoomService.getRooms(filters),
    select: (data) => data.data || [],
    staleTime: 30000 // 30 seconds
  });
}

export function useRoomQuery(id: string) {
  return useQuery({
    queryKey: [ROOMS_QUERY_KEY, id],
    queryFn: () => RoomService.getRoomById(id),
    select: (data) => data.data,
    enabled: !!id
  });
}

export function useRoomByCodeQuery(code: string) {
  return useQuery({
    queryKey: [ROOMS_QUERY_KEY, 'code', code],
    queryFn: () => RoomService.getRoomByCode(code),
    select: (data) => data.data,
    enabled: !!code
  });
}
