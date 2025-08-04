'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Crown,
  Shield,
  Users,
  MoreVertical,
  X,
  Ban,
  UserPlus,
  Volume2,
  Clock,
  Check,
  AlertCircle
} from 'lucide-react';
import type { User, JoinRequest } from '../utils/types';

interface UsersSidebarProps {
  users: User[];
  joinRequests?: JoinRequest[];
  currentUserRole: 'host' | 'moderator' | 'participant';
  currentUserNickname: string;
  onAcceptJoinRequest?: (requestId: string) => void;
  onRejectJoinRequest?: (requestId: string) => void;
  onAcceptAllJoinRequests?: () => void;
  onRejectAllJoinRequests?: () => void;
}

export default function UsersSidebar({
  users,
  joinRequests = [],
  currentUserRole,
  currentUserNickname,
  onAcceptJoinRequest,
  onRejectJoinRequest,
  onAcceptAllJoinRequests,
  onRejectAllJoinRequests
}: UsersSidebarProps) {
  console.log('🚀 ~ UsersSidebar ~ users:', users);
  const canModerate =
    currentUserRole === 'host' || currentUserRole === 'moderator';
  const onlineUsers = users.filter((u) => u.online);

  return (
    <Card className='flex h-full flex-col border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl backdrop-blur-xl'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle className='flex items-center text-white'>
          <Users className='mr-2 h-5 w-5 text-blue-400' />
          Mọi người
        </CardTitle>
        <Badge className='border-blue-500/30 bg-blue-500/20 font-semibold text-blue-300'>
          {onlineUsers.length}
        </Badge>
      </CardHeader>
      <CardContent className='scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 flex-1 space-y-4 overflow-y-auto'>
        {/* Join Requests Section */}
        {canModerate && joinRequests.length > 0 && (
          <div className='space-y-2'>
            <div className='flex flex-col'>
              <h3 className='flex items-center text-sm font-semibold text-orange-300'>
                <Clock className='mr-2 h-4 w-4' />
                Yêu cầu tham gia ({joinRequests.length})
              </h3>
              {joinRequests.length > 1 && (
                <div className='my-2 flex space-x-2'>
                  <Button
                    size={'sm'}
                    variant='ghost'
                    onClick={onAcceptAllJoinRequests}
                    className='flex-1 border-[1px] border-green-300 px-2 text-xs text-green-300 hover:bg-green-500/10 hover:text-green-200'
                  >
                    <Check className='mr-1 h-3 w-3' />
                    Chấp nhận hết
                  </Button>
                  <Button
                    size={'sm'}
                    variant='ghost'
                    onClick={onRejectAllJoinRequests}
                    className='flex-1 border-[1px] border-red-300 px-2 text-xs text-red-300 hover:bg-red-500/10 hover:text-red-200'
                  >
                    <X className='mr-1 h-3 w-3' />
                    Từ chối hết
                  </Button>
                </div>
              )}
            </div>

            {joinRequests.map((request) => (
              <div
                key={request.id}
                className='group flex items-center justify-between rounded-lg border border-orange-500/20 bg-orange-500/5 p-3 transition-all duration-200 hover:border-orange-500/30 hover:bg-orange-500/10'
              >
                <div className='flex items-center space-x-3'>
                  <div className='relative'>
                    <div className='h-3 w-3 rounded-full bg-orange-400 shadow-lg'>
                      <div className='absolute inset-0 animate-ping rounded-full bg-orange-400 opacity-30'></div>
                    </div>
                  </div>
                  <div>
                    <p className='font-medium text-white'>{request.nickname}</p>
                    <p className='text-xs text-white/60'>
                      {new Date(request.requestedAt).toLocaleTimeString(
                        'vi-VN',
                        {
                          hour: '2-digit',
                          minute: '2-digit'
                        }
                      )}
                    </p>
                  </div>
                </div>

                <div className='flex space-x-1'>
                  <Button
                    size='sm'
                    variant='ghost'
                    onClick={() => onAcceptJoinRequest?.(request.id)}
                    className='h-8 w-8 p-0 text-green-300 hover:bg-green-500/10 hover:text-green-200'
                  >
                    <Check className='h-4 w-4' />
                  </Button>
                  <Button
                    size='sm'
                    variant='ghost'
                    onClick={() => onRejectJoinRequest?.(request.id)}
                    className='h-8 w-8 p-0 text-red-300 hover:bg-red-500/10 hover:text-red-200'
                  >
                    <X className='h-4 w-4' />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* Online Users */}
        <h3 className='flex items-center text-sm font-semibold text-green-300'>
          <Users className='mr-2 h-4 w-4' />
          Trong phòng
        </h3>
        <div className='space-y-2'>
          {onlineUsers.map((user) => (
            <div
              key={user.id}
              className='group flex items-center justify-between rounded-lg border border-transparent bg-white/5 p-3 transition-all duration-200 hover:border-white/10 hover:bg-white/10'
            >
              <div className='flex items-center space-x-3'>
                <div className='relative'>
                  <div className='h-3 w-3 rounded-full bg-green-400 shadow-lg'>
                    <div className='absolute inset-0 animate-ping rounded-full bg-green-400 opacity-30'></div>
                  </div>
                </div>
                <div>
                  <p className='flex items-center font-medium text-white transition-colors group-hover:text-white'>
                    {user.nickname}
                    {user.role === 'host' && (
                      <Crown className='ml-2 h-4 w-4 text-yellow-400 drop-shadow-sm' />
                    )}
                    {user.role === 'moderator' && (
                      <Shield className='ml-2 h-4 w-4 text-blue-400 drop-shadow-sm' />
                    )}
                  </p>
                  <p className='text-xs font-medium text-white/60 capitalize'>
                    {user.role === 'host'
                      ? 'Chủ phòng'
                      : user.role === 'moderator'
                        ? 'Quản trị viên'
                        : 'Thành viên'}
                  </p>
                </div>
              </div>

              {canModerate && user.id !== currentUserNickname && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size='sm'
                      variant='ghost'
                      className='h-8 w-8 p-0 text-white/40 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white/10 hover:text-white'
                    >
                      <MoreVertical className='h-4 w-4' />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className='border-white/20 bg-slate-800/95 shadow-2xl backdrop-blur-xl'
                    align='end'
                    sideOffset={5}
                  >
                    {currentUserRole === 'host' &&
                      user.role === 'participant' && (
                        <DropdownMenuItem className='cursor-pointer text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white'>
                          <UserPlus className='mr-2 h-4 w-4' />
                          Làm Moderator
                        </DropdownMenuItem>
                      )}
                    {currentUserRole === 'host' &&
                      user.role === 'moderator' && (
                        <DropdownMenuItem className='cursor-pointer text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white'>
                          <X className='mr-2 h-4 w-4' />
                          Thu hồi Moderator
                        </DropdownMenuItem>
                      )}
                    <DropdownMenuSeparator className='bg-white/20' />

                    <DropdownMenuItem className='cursor-pointer text-red-300 hover:bg-red-500/10 hover:text-red-300 focus:bg-red-500/10 focus:text-red-300'>
                      <Ban className='mr-2 h-4 w-4' />
                      Chặn người dùng
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Add custom scrollbar styles
const scrollbarStyles = `
  .scrollbar-thin::-webkit-scrollbar {
    width: 4px;
  }
  .scrollbar-track-white\/5::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
  }
  .scrollbar-thumb-white\/20::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 2px;
  }
  .scrollbar-thumb-white\/20::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = scrollbarStyles;
  if (!document.head.querySelector('#users-sidebar-scrollbar-styles')) {
    style.id = 'users-sidebar-scrollbar-styles';
    document.head.appendChild(style);
  }
}
