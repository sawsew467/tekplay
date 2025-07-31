'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Flag, Send } from 'lucide-react';

export default function FeedbackDialog() {
  return (
    <div className='fixed right-6 bottom-6 z-50'>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant='gradient'
            size='lg'
            className='rounded-full hover:scale-110'
          >
            <Flag className='h-5 w-5' />
            Góp ý
          </Button>
        </DialogTrigger>
        <DialogContent className='border-white/20 bg-slate-900/95 text-white shadow-2xl backdrop-blur-xl'>
          <DialogHeader>
            <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-xl text-transparent'>
              Báo lỗi / Góp ý
            </DialogTitle>
            <DialogDescription className='text-white/70'>
              Chia sẻ trải nghiệm của bạn để chúng tôi cải thiện TekPlay
            </DialogDescription>
          </DialogHeader>
          <div className='space-y-4'>
            <Textarea
              placeholder='Mô tả vấn đề hoặc ý kiến của bạn...'
              className='resize-none border-white/20 bg-white/10 text-white transition-all duration-200 placeholder:text-white/50 hover:border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20'
              rows={4}
            />
            <Button variant='gradient' className='w-full'>
              <Send className='h-4 w-4' />
              Gửi góp ý
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
