'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Settings,
  Copy,
  Users,
  Crown,
  Shield,
  Music
} from 'lucide-react';
import type { Room, RoomSettings, User } from '../utils/types';

interface RoomHeaderProps {
  room: Room;
  users: User[];
  roomSettings: RoomSettings;
  setRoomSettings: (settings: RoomSettings | ((prev: RoomSettings) => RoomSettings)) => void;
  showUsers: boolean;
  setShowUsers: (show: boolean) => void;
}

export default function RoomHeader({
  room,
  users,
  roomSettings,
  setRoomSettings,
  showUsers,
  setShowUsers
}: RoomHeaderProps) {
  const copyRoomLink = () => {
    navigator.clipboard.writeText(`https://tekplay.app/room/${room.id}`);
    // Show toast notification
  };

  return (
    <header className='sticky top-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-xl'>
      <div className='container mx-auto px-4 py-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-4'>
            <div className='flex items-center space-x-2'>
              <Music className='h-6 w-6 text-purple-400' />
              <h1 className='text-xl font-bold text-white'>
                {room.name}
              </h1>
            </div>
            <Badge
              className={`${
                room.currentUser.role === 'host'
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                  : room.currentUser.role === 'moderator'
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                    : 'bg-gradient-to-r from-gray-500 to-gray-600'
              } border-0 text-white`}
            >
              {room.currentUser.role === 'host' && (
                <Crown className='mr-1 h-3 w-3' />
              )}
              {room.currentUser.role === 'moderator' && (
                <Shield className='mr-1 h-3 w-3' />
              )}
              {room.currentUser.role === 'host'
                ? 'Host'
                : room.currentUser.role === 'moderator'
                  ? 'Moderator'
                  : 'Người tham gia'}
            </Badge>
          </div>

          <div className='flex items-center space-x-3'>
            <Button
              variant='outline'
              size='sm'
              onClick={copyRoomLink}
              className='border-white/20 bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-purple-500/25 hover:border-purple-400/50'
            >
              <Copy className='mr-2 h-4 w-4' />
              Sao chép link
            </Button>

            <Button
              variant='outline'
              size='sm'
              onClick={() => setShowUsers(!showUsers)}
              className='border-white/20 bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-blue-500/25 hover:border-blue-400/50'
            >
              <Users className='mr-2 h-4 w-4' />
              {users.filter((u) => u.online).length}
            </Button>

            {(room.currentUser.role === 'host' ||
              room.currentUser.role === 'moderator') && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant='outline'
                    size='sm'
                    className='border-white/20 bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-cyan-500/25 hover:border-cyan-400/50'
                  >
                    <Settings className='h-4 w-4' />
                  </Button>
                </DialogTrigger>
                <DialogContent className='border-white/20 bg-slate-900/95 text-white backdrop-blur-xl shadow-2xl'>
                  <DialogHeader>
                    <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-xl text-transparent'>
                      Cài đặt phòng
                    </DialogTitle>
                  </DialogHeader>
                  <div className='space-y-6'>
                    <div className='flex items-center justify-between'>
                      <Label
                        htmlFor='require-approval'
                        className='text-white/90'
                      >
                        Yêu cầu duyệt bài
                      </Label>
                      <Switch
                        id='require-approval'
                        checked={roomSettings.requireApproval}
                        onCheckedChange={(checked) =>
                          setRoomSettings((prev) => ({
                            ...prev,
                            requireApproval: checked
                          }))
                        }
                      />
                    </div>
                    <div className='flex items-center justify-between'>
                      <Label
                        htmlFor='allow-anonymous'
                        className='text-white/90'
                      >
                        Cho phép người chưa đăng nhập
                      </Label>
                      <Switch
                        id='allow-anonymous'
                        checked={roomSettings.allowAnonymous}
                        onCheckedChange={(checked) =>
                          setRoomSettings((prev) => ({
                            ...prev,
                            allowAnonymous: checked
                          }))
                        }
                      />
                    </div>
                    <div className='flex items-center justify-between'>
                      <Label htmlFor='allow-chat' className='text-white/90'>
                        Cho phép chat
                      </Label>
                      <Switch
                        id='allow-chat'
                        checked={roomSettings.allowChat}
                        onCheckedChange={(checked) =>
                          setRoomSettings((prev) => ({
                            ...prev,
                            allowChat: checked
                          }))
                        }
                      />
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}