'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Play,
  Plus,
  ArrowRight,
  Music,
  UserCheck,
  Headphones,
  Radio,
  Sparkles,
  Home,
  Loader2
} from 'lucide-react';
import { UserButton, useUser } from '@clerk/nextjs';
import Link from 'next/link';
import {
  useCreateRoomMutation,
  useJoinRoomMutation
} from '@/features/music-room/hooks/useRoomsMutation';
import { useRoomsQuery } from '@/features/music-room/hooks/useRoomsQuery';
import { toast } from 'sonner';

export default function AppPage() {
  const { user } = useUser();
  const [joinRoomCode, setJoinRoomCode] = useState('');

  // React Query hooks
  const createRoomMutation = useCreateRoomMutation();
  const joinRoomMutation = useJoinRoomMutation();
  const { data: userRooms } = useRoomsQuery({ ownerId: user?.id });

  const handleCreateRoom = async () => {
    try {
      const result = await createRoomMutation.mutateAsync({
        title: `${user?.firstName || user?.username || 'User'}'s Room`,
        description: 'Phòng nhạc được tạo từ trang chủ',
        isPublic: true,
        requireApproval: false
      });

      if (result.error) {
        toast.error(result.error);
        return;
      }

      if (result.data) {
        toast.success('Tạo phòng thành công!');
        // Redirect to the new room
        window.location.href = `/${result.data.code}`;
      }
    } catch (error) {
      toast.error('Không thể tạo phòng');
    }
  };

  const handleJoinRoom = async () => {
    if (!joinRoomCode.trim()) {
      toast.error('Vui lòng nhập mã phòng');
      return;
    }

    try {
      const result = await joinRoomMutation.mutateAsync(
        joinRoomCode.trim().toUpperCase()
      );

      if (result.error) {
        toast.error(result.error);
        return;
      }

      if (result.data) {
        toast.success('Tham gia phòng thành công!');
        // Redirect to the room
        window.location.href = `/${result.data.code}`;
      }
    } catch (error) {
      toast.error('Không thể tham gia phòng');
    }
  };

  return (
    <div className='flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
      {/* Animated Background */}
      <div className='pointer-events-none fixed inset-0 overflow-hidden'>
        <div className='absolute -inset-10 opacity-50'>
          <div className='absolute top-1/4 left-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-500 mix-blend-multiply blur-xl filter'></div>
          <div className='animation-delay-2000 absolute top-3/4 right-1/4 h-96 w-96 animate-pulse rounded-full bg-cyan-500 mix-blend-multiply blur-xl filter'></div>
          <div className='animation-delay-4000 absolute bottom-1/4 left-1/2 h-96 w-96 animate-pulse rounded-full bg-pink-500 mix-blend-multiply blur-xl filter'></div>
        </div>
      </div>

      {/* Header */}
      <header className='relative z-10 flex h-20 items-center border-b border-white/20 bg-white/10 px-4 backdrop-blur-md lg:px-6'>
        <Link href='/' className='group flex items-center justify-center'>
          <div className='relative'>
            <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400 to-cyan-400 opacity-75 blur transition duration-300 group-hover:opacity-100'></div>
            <div className='relative rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 p-3'>
              <Play className='h-4 w-4 text-white' />
            </div>
          </div>
          <span className='ml-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-xl font-bold text-transparent'>
            TekPlay
          </span>
          <Badge className='ml-2 border-0 bg-gradient-to-r from-purple-500 to-cyan-500 text-white'>
            Beta
          </Badge>
        </Link>

        <div className='ml-auto flex items-center gap-4'>
          <Link
            href='/dashboard/rooms'
            className='flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white'
          >
            <Music className='h-4 w-4' />
            Quản lý phòng
          </Link>
          <span className='text-sm text-white/80'>
            Xin chào, {user?.firstName || user?.username || 'User'}!
          </span>
          <UserButton />
        </div>
      </header>

      <main className='relative z-10 flex-1'>
        {/* Hero Section */}
        <section className='w-full py-20 md:py-32'>
          <div className='container mx-auto px-4 md:px-6'>
            <div className='flex flex-col items-center space-y-12 text-center'>
              <div className='space-y-6'>
                <div className='mb-4 flex items-center justify-center space-x-2'>
                  <Sparkles className='h-5 w-5 text-yellow-400' />
                  <span className='rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/80 backdrop-blur-sm'>
                    Chào mừng đến với TekPlay
                  </span>
                  <Sparkles className='h-5 w-5 text-yellow-400' />
                </div>

                <h1 className='text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl'>
                  <span className='bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent'>
                    Tạo phòng nhạc
                  </span>
                  <br />
                  <span className='bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent'>
                    của riêng bạn
                  </span>
                </h1>

                <p className='mx-auto max-w-[800px] text-xl leading-relaxed text-white/70'>
                  Bắt đầu tạo phòng nhạc mới với mã ngẫu nhiên hoặc tham gia
                  phòng nhạc hiện có
                </p>
              </div>

              <div className='grid w-full max-w-4xl gap-8 md:grid-cols-2'>
                {/* Create Room Card */}
                <Card className='group relative overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-purple-500/50'>
                  <div className='absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>
                  <CardHeader className='relative text-center'>
                    <div className='mb-4 flex justify-center'>
                      <div className='flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 transition-transform duration-300 group-hover:scale-110'>
                        <Plus className='h-10 w-10 text-white' />
                      </div>
                    </div>
                    <CardTitle className='text-2xl text-white'>
                      Tạo phòng nhạc mới
                    </CardTitle>
                    <CardDescription className='text-lg leading-relaxed text-white/70'>
                      Tạo phòng nhạc với mã ngẫu nhiên và bắt đầu nhận yêu cầu
                      từ bạn bè
                    </CardDescription>
                  </CardHeader>
                  <CardContent className='relative'>
                    <Button
                      onClick={handleCreateRoom}
                      disabled={createRoomMutation.isPending}
                      className='w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg hover:from-purple-600 hover:to-purple-700'
                      size='lg'
                    >
                      {createRoomMutation.isPending ? (
                        <>
                          <Radio className='mr-2 h-5 w-5 animate-spin' />
                          Đang tạo...
                        </>
                      ) : (
                        <>
                          <Plus className='mr-2 h-5 w-5' />
                          Tạo phòng ngay
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                {/* Join Room Card */}
                <Card className='group relative overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-500/50'>
                  <div className='absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>
                  <CardHeader className='relative text-center'>
                    <div className='mb-4 flex justify-center'>
                      <div className='flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 transition-transform duration-300 group-hover:scale-110'>
                        <Users className='h-10 w-10 text-white' />
                      </div>
                    </div>
                    <CardTitle className='text-2xl text-white'>
                      Tham gia phòng nhạc
                    </CardTitle>
                    <CardDescription className='text-lg leading-relaxed text-white/70'>
                      Nhập mã phòng để tham gia và gửi yêu cầu nhạc yêu thích
                    </CardDescription>
                  </CardHeader>
                  <CardContent className='relative space-y-4'>
                    <div>
                      <Label htmlFor='join-room-code' className='text-white/90'>
                        Mã phòng
                      </Label>
                      <Input
                        id='join-room-code'
                        placeholder='Nhập mã phòng (VD: ABCD-1234)'
                        value={joinRoomCode}
                        onChange={(e) =>
                          setJoinRoomCode(e.target.value.toUpperCase())
                        }
                        className='mt-2 border-white/20 bg-white/10 tracking-wider text-white placeholder:text-white/50 focus:border-cyan-400'
                        onKeyDown={(e) => e.key === 'Enter' && handleJoinRoom()}
                      />
                    </div>
                    <Button
                      onClick={handleJoinRoom}
                      disabled={
                        joinRoomMutation.isPending || !joinRoomCode.trim()
                      }
                      className='w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg hover:from-cyan-600 hover:to-cyan-700'
                      size='lg'
                    >
                      {joinRoomMutation.isPending ? (
                        <>
                          <Radio className='mr-2 h-5 w-5 animate-spin' />
                          Đang tham gia...
                        </>
                      ) : (
                        <>
                          <ArrowRight className='mr-2 h-5 w-5' />
                          Tham gia phòng
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Access to Recent Rooms */}
              {userRooms && userRooms.length > 0 && (
                <div className='mt-12 w-full max-w-2xl'>
                  <h3 className='mb-4 text-center text-lg font-semibold text-white'>
                    Phòng nhạc của bạn
                  </h3>
                  <div className='grid gap-3'>
                    {userRooms.slice(0, 3).map((room) => (
                      <Card
                        key={room.id}
                        className='border-white/20 bg-white/5 backdrop-blur-xl transition-all hover:bg-white/10'
                      >
                        <CardContent className='p-4'>
                          <div className='flex items-center justify-between'>
                            <div className='flex-1'>
                              <h4 className='font-medium text-white'>
                                {room.title || 'Untitled Room'}
                              </h4>
                              <p className='text-sm text-white/60'>
                                Mã: {room.code} •{' '}
                                {room._count?.songRequests || 0} bài hát
                              </p>
                            </div>
                            <Link
                              href={`/${room.code}`}
                              className='rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 px-3 py-1 text-sm text-white transition-opacity hover:opacity-90'
                            >
                              Vào phòng
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  {userRooms.length > 3 && (
                    <div className='mt-4 text-center'>
                      <Link
                        href='/dashboard/rooms'
                        className='text-sm text-white/70 hover:text-white'
                      >
                        Xem tất cả ({userRooms.length}) →
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Stats */}
              <div className='mt-16 flex flex-wrap justify-center gap-8 border-t border-white/10 pt-8'>
                <div className='text-center'>
                  <div className='mb-2 flex items-center justify-center'>
                    <Music className='mr-2 h-6 w-6 text-purple-400' />
                    <div className='text-2xl font-bold text-white'>
                      {userRooms?.length || 0}
                    </div>
                  </div>
                  <div className='text-sm text-white/60'>Phòng đã tạo</div>
                </div>
                <div className='text-center'>
                  <div className='mb-2 flex items-center justify-center'>
                    <UserCheck className='mr-2 h-6 w-6 text-cyan-400' />
                    <div className='text-2xl font-bold text-white'>0</div>
                  </div>
                  <div className='text-sm text-white/60'>Phòng đã tham gia</div>
                </div>
                <div className='text-center'>
                  <div className='mb-2 flex items-center justify-center'>
                    <Headphones className='mr-2 h-6 w-6 text-pink-400' />
                    <div className='text-2xl font-bold text-white'>
                      {userRooms?.reduce(
                        (total, room) =>
                          total + (room._count?.songRequests || 0),
                        0
                      ) || 0}
                    </div>
                  </div>
                  <div className='text-sm text-white/60'>
                    Bài hát trong phòng
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='relative z-10 flex w-full shrink-0 flex-col items-center gap-2 border-t border-white/20 bg-white/5 px-4 py-6 backdrop-blur-md sm:flex-row md:px-6'>
        <div className='flex items-center space-x-2'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500'>
            <Play className='h-4 w-4 text-white' />
          </div>
          <p className='text-sm text-white/60'>
            © 2024 TekPlay. Tất cả quyền được bảo lưu.
          </p>
        </div>
        <nav className='flex gap-6 sm:ml-auto sm:gap-8'>
          <Link
            href='/'
            className='flex items-center text-sm text-white/60 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            <Home className='mr-1 h-4 w-4' />
            Trang chủ
          </Link>
        </nav>
      </footer>
    </div>
  );
}
