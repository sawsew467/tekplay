'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  Copy, 
  Users, 
  Crown, 
  Shield, 
  Music, 
  MoreVertical,
  Edit3,
  LogOut,
  Trash2
} from 'lucide-react';
import { useUpdateRoomMutation, useDeleteRoomMutation } from '../hooks/useRoomsMutation';
import { toast } from 'sonner';
import type { Room, RoomSettings, User } from '../utils/types';

interface RoomHeaderProps {
  room: Room;
  users: User[];
  roomSettings: RoomSettings;
  setRoomSettings: (
    settings: RoomSettings | ((prev: RoomSettings) => RoomSettings)
  ) => void;
  showUsers: boolean;
  setShowUsers: (show: boolean) => void;
  roomId: string;
  roomCode: string;
}

export default function RoomHeader({
  room,
  users,
  roomSettings,
  setRoomSettings,
  showUsers,
  setShowUsers,
  roomId,
  roomCode
}: RoomHeaderProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(room.name);
  const [editDescription, setEditDescription] = useState('');

  const updateRoomMutation = useUpdateRoomMutation();
  const deleteRoomMutation = useDeleteRoomMutation();

  const copyRoomLink = async () => {
    const url = `${window.location.origin}/${roomCode}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link phòng đã được sao chép!');
    } catch (error) {
      toast.error('Không thể sao chép link');
    }
  };

  const copyRoomCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      toast.success('Mã phòng đã được sao chép!');
    } catch (error) {
      toast.error('Không thể sao chép mã phòng');
    }
  };

  const handleUpdateRoom = async () => {
    try {
      const result = await updateRoomMutation.mutateAsync({
        id: roomId,
        data: {
          title: editTitle,
          description: editDescription,
          requireApproval: roomSettings.requireApproval,
          isPublic: true // Keep as public for now
        }
      });

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success('Cập nhật phòng thành công!');
      setIsEditDialogOpen(false);
    } catch (error) {
      toast.error('Không thể cập nhật phòng');
    }
  };

  const handleDeleteRoom = async () => {
    if (!confirm('Bạn có chắc chắn muốn xóa phòng này? Hành động này không thể hoàn tác.')) {
      return;
    }

    try {
      const result = await deleteRoomMutation.mutateAsync(roomId);

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success('Xóa phòng thành công!');
      window.location.href = '/dashboard/rooms';
    } catch (error) {
      toast.error('Không thể xóa phòng');
    }
  };

  const handleLeaveRoom = () => {
    if (confirm('Bạn có muốn rời khỏi phòng này?')) {
      window.location.href = '/dashboard/rooms';
    }
  };

  return (
    <>
      <header className='sticky top-0 z-50 border-b border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-xl'>
        <div className='container mx-auto px-4 py-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center space-x-4'>
              <div className='flex items-center space-x-2'>
                <Music className='h-6 w-6 text-purple-400' />
                <div>
                  <h1 className='text-xl font-bold text-white'>{room.name}</h1>
                  <div className='flex items-center space-x-2 text-sm text-white/60'>
                    <span>Mã: {roomCode}</span>
                    <button
                      onClick={copyRoomCode}
                      className="hover:text-white transition-colors"
                      title="Sao chép mã phòng"
                    >
                      <Copy className='h-3 w-3' />
                    </button>
                  </div>
                </div>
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
              {/* Current User Display */}
              <div className='flex items-center space-x-2 rounded-lg bg-white/10 px-3 py-2 backdrop-blur-sm'>
                <Avatar className='h-8 w-8'>
                  <AvatarImage src={room.currentUser.avatar} />
                  <AvatarFallback className='bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs font-semibold'>
                    {room.currentUser.nickname.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className='text-sm font-medium text-white'>
                  {room.currentUser.nickname}
                </span>
              </div>

              <Button
                variant='outline'
                size='sm'
                onClick={copyRoomLink}
                className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-purple-400/50 hover:bg-white/20 hover:shadow-purple-500/25'
              >
                <Copy className='mr-2 h-4 w-4' />
                Chia sẻ
              </Button>

              <Button
                variant='outline'
                size='sm'
                onClick={() => setShowUsers(!showUsers)}
                className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-blue-400/50 hover:bg-white/20 hover:shadow-blue-500/25'
              >
                <Users className='mr-2 h-4 w-4' />
                {users.filter((u) => u.online).length}
              </Button>

              {/* Settings for host/moderator */}
              {(room.currentUser.role === 'host' ||
                room.currentUser.role === 'moderator') && (
                <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant='outline'
                      size='sm'
                      className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-cyan-400/50 hover:bg-white/20 hover:shadow-cyan-500/25'
                    >
                      <Settings className='h-4 w-4' />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className='border-white/20 bg-slate-900/95 text-white shadow-2xl backdrop-blur-xl'>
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
                    <DialogFooter>
                      <Button
                        onClick={() => setIsSettingsDialogOpen(false)}
                        variant="outline"
                      >
                        Đóng
                      </Button>
                      <Button
                        onClick={async () => {
                          await handleUpdateRoom();
                          setIsSettingsDialogOpen(false);
                        }}
                        disabled={updateRoomMutation.isPending}
                      >
                        {updateRoomMutation.isPending ? 'Đang lưu...' : 'Lưu thay đổi'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}

              {/* More options menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='outline'
                    size='sm'
                    className='border-white/20 bg-white/10 text-white shadow-lg transition-all duration-200 hover:border-gray-400/50 hover:bg-white/20'
                  >
                    <MoreVertical className='h-4 w-4' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-slate-900/95 border-white/20 text-white">
                  <DropdownMenuLabel>Tùy chọn</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/20" />
                  
                  {room.currentUser.role === 'host' && (
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                        <Edit3 className="mr-2 h-4 w-4" />
                        Chỉnh sửa phòng
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={handleDeleteRoom}
                        className="text-red-400 focus:text-red-300"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Xóa phòng
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  )}
                  
                  {room.currentUser.role !== 'host' && (
                    <DropdownMenuItem onClick={handleLeaveRoom}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Rời phòng
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Edit Room Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className='border-white/20 bg-slate-900/95 text-white shadow-2xl backdrop-blur-xl'>
          <DialogHeader>
            <DialogTitle>Chỉnh sửa thông tin phòng</DialogTitle>
          </DialogHeader>
          <div className='space-y-4'>
            <div>
              <Label htmlFor="edit-title">Tên phòng</Label>
              <Input
                id="edit-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="bg-white/10 border-white/20 text-white"
                placeholder="Nhập tên phòng..."
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Mô tả</Label>
              <Textarea
                id="edit-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="bg-white/10 border-white/20 text-white resize-none"
                placeholder="Nhập mô tả phòng..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              onClick={() => setIsEditDialogOpen(false)}
              variant="outline"
            >
              Hủy
            </Button>
            <Button
              onClick={handleUpdateRoom}
              disabled={updateRoomMutation.isPending || !editTitle.trim()}
            >
              {updateRoomMutation.isPending ? 'Đang lưu...' : 'Lưu thay đổi'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
