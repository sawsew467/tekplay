'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';

const guestNameSchema = z.object({
  name: z
    .string()
    .min(1, 'Tên không được để trống')
    .max(50, 'Tên không được quá 50 ký tự')
    .regex(/^[a-zA-Z0-9\s\u00C0-\u024F\u1E00-\u1EFFàáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđĐ]+$/, 'Tên chỉ được chứa chữ cái, số và khoảng trắng'),
});

type GuestNameForm = z.infer<typeof guestNameSchema>;

interface GuestNameDialogProps {
  open: boolean;
  onSubmit: (name: string) => void;
  roomTitle?: string;
}

export function GuestNameDialog({ open, onSubmit, roomTitle }: GuestNameDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<GuestNameForm>({
    resolver: zodResolver(guestNameSchema),
    defaultValues: {
      name: '',
    },
  });

  const handleSubmit = async (data: GuestNameForm) => {
    setIsSubmitting(true);
    try {
      // Store guest name in localStorage for persistence
      localStorage.setItem('guest_name', data.name);
      localStorage.setItem('guest_name_timestamp', Date.now().toString());
      
      onSubmit(data.name);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[425px]" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-cyan-500">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Chào mừng bạn!</DialogTitle>
              <DialogDescription>
                {roomTitle ? `Nhập tên để tham gia "${roomTitle}"` : 'Nhập tên của bạn để tham gia phòng nhạc'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên hiển thị *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập tên của bạn..."
                      {...field}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          form.handleSubmit(handleSubmit)();
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? 'Đang tham gia...' : 'Tham gia phòng'}
              </Button>
            </div>
          </form>
        </Form>

        <div className="text-xs text-muted-foreground text-center">
          Tên của bạn sẽ được hiển thị cho những người khác trong phòng
        </div>
      </DialogContent>
    </Dialog>
  );
}