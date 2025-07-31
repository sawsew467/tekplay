'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Heart, Send, Plus } from 'lucide-react';

interface SongRequestDialogProps {
  newSongUrl: string;
  setNewSongUrl: (url: string) => void;
  newSongMessage: string;
  setNewSongMessage: (message: string) => void;
  newSongRepeat: number;
  setNewSongRepeat: (repeat: number) => void;
  nickname: string;
  setNickname: (nickname: string) => void;
  currentUserNickname?: string;
  onSubmit: () => void;
}

export default function SongRequestDialog({
  newSongUrl,
  setNewSongUrl,
  newSongMessage,
  setNewSongMessage,
  newSongRepeat,
  setNewSongRepeat,
  nickname,
  setNickname,
  currentUserNickname,
  onSubmit
}: SongRequestDialogProps) {
  const handleSubmit = () => {
    if (!newSongUrl) return;
    onSubmit();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant='gradient'
          size='sm'
          className='bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
        >
          Đề xuất bài hát
          <Plus className='h-4 w-4' />
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md border-white/20 bg-slate-900/95 text-white shadow-2xl backdrop-blur-xl'>
        <DialogHeader>
          <DialogTitle className='flex items-center bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-xl text-transparent'>
            <Heart className='mr-2 h-6 w-6 text-pink-400' />
            Gửi bài hát yêu thích
          </DialogTitle>
          <DialogDescription className='text-white/70'>
            Chia sẻ bài hát yêu thích với mọi người trong phòng
          </DialogDescription>
        </DialogHeader>
        <div className='space-y-4'>
          <div>
            <Label htmlFor='song-url' className='mb-2 block text-white/90'>
              Link YouTube
            </Label>
            <Input
              id='song-url'
              placeholder='Dán link YouTube vào đây...'
              value={newSongUrl}
              onChange={(e) => setNewSongUrl(e.target.value)}
              className='border-white/20 bg-white/10 text-white transition-all duration-200 placeholder:text-white/50 hover:border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20'
            />
          </div>

          <div>
            <Label htmlFor='song-message' className='mb-2 block text-white/90'>
              Lời nhắn (tuỳ chọn)
            </Label>
            <Textarea
              id='song-message'
              placeholder='Viết lời chúc hoặc lý do bạn muốn nghe bài này...'
              value={newSongMessage}
              onChange={(e) => setNewSongMessage(e.target.value)}
              className='resize-none border-white/20 bg-white/10 text-white transition-all duration-200 placeholder:text-white/50 hover:border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20'
              rows={3}
            />
          </div>

          <div className='flex items-center space-x-4'>
            <div className='flex items-center space-x-2'>
              <Label htmlFor='repeat-count' className='text-white/90'>
                Số lần lặp:
              </Label>
              <Input
                id='repeat-count'
                type='number'
                min='1'
                max='5'
                value={newSongRepeat}
                onChange={(e) =>
                  setNewSongRepeat(parseInt(e.target.value) || 1)
                }
                className='w-20 border-white/20 bg-white/10 text-white transition-all duration-200 hover:border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20'
              />
            </div>

            {!currentUserNickname && (
              <div className='flex-1'>
                <Input
                  placeholder='Nhập nickname của bạn'
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className='border-white/20 bg-white/10 text-white transition-all duration-200 placeholder:text-white/50 hover:border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20'
                />
              </div>
            )}
          </div>

          <Button
            variant='gradient'
            onClick={handleSubmit}
            disabled={!newSongUrl || (!currentUserNickname && !nickname)}
            className='w-full disabled:hover:scale-100'
          >
            <Send className='mr-2 h-4 w-4' />
            Gửi yêu cầu
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
