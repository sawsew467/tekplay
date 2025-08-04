'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Play,
  CheckCircle,
  Headphones,
  Sparkles,
  Zap,
  Star,
  ArrowRight,
  Youtube,
  MessageCircle,
  Radio,
  Plus,
  LogIn
} from 'lucide-react';
import Link from 'next/link';
import { SignedOut, SignedIn, UserButton, SignInButton } from '@clerk/nextjs';
import { useState } from 'react';

export default function LandingPage() {
  const [joinRoomCode, setJoinRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleJoinRoom = async () => {
    if (!joinRoomCode.trim()) return;

    setIsJoining(true);
    try {
      // Demo only - no actual API call
      console.log('Demo: Joining room', joinRoomCode);
      alert('Demo: Tính năng tham gia phòng sẽ có sớm!');
    } catch (error) {
      console.error('Demo error:', error);
    } finally {
      setIsJoining(false);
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
        <nav className='ml-auto flex items-center gap-6 sm:gap-8'>
          <Link
            href='#features'
            className='text-sm font-medium text-white/80 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Tính năng
          </Link>
          <Link
            href='#how-it-works'
            className='text-sm font-medium text-white/80 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Cách hoạt động
          </Link>
          <Link
            href='#contact'
            className='text-sm font-medium text-white/80 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Liên hệ
          </Link>
          <SignedOut>
            <SignInButton mode='modal' forceRedirectUrl='/app'>
              <Button variant='gradient' size='sm'>
                <LogIn className='mr-2 h-4 w-4' />
                Đăng nhập
              </Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </nav>
      </header>

      <main className='relative z-10 flex-1'>
        {/* Hero Section */}
        <section className='w-full py-20 md:py-32 lg:py-40'>
          <div className='container mx-auto px-4 md:px-6'>
            <div className='flex flex-col items-center space-y-8 text-center'>
              <div className='space-y-6'>
                <div className='mb-4 flex items-center justify-center space-x-2'>
                  <Sparkles className='h-5 w-5 text-yellow-400' />
                  <span className='rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/80 backdrop-blur-sm'>
                    Nền tảng phòng nhạc trực tuyến thế hệ mới
                  </span>
                  <Sparkles className='h-5 w-5 text-yellow-400' />
                </div>

                <h1 className='text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl'>
                  <span className='bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent'>
                    Tạo phòng nhạc
                  </span>
                  <br />
                  <span className='bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent'>
                    cùng bạn bè
                  </span>
                </h1>

                <p className='mx-auto max-w-[800px] text-xl leading-relaxed text-white/70'>
                  Tạo và tham gia phòng nhạc với{' '}
                  <span className='font-semibold text-purple-300'>TekPlay</span>{' '}
                  - nơi mọi người có thể gửi bài hát yêu thích kèm lời nhắn,
                  cùng nhau thưởng thức âm nhạc trong không gian chung.
                </p>
              </div>

              <div className='mt-12 flex flex-col gap-6 sm:flex-row'>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant='gradient' size='xl'>
                      Tham gia phòng nhạc
                      <ArrowRight className='ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1' />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className='border-white/20 bg-slate-900/95 text-white backdrop-blur-xl sm:max-w-[450px]'>
                    <DialogHeader>
                      <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-2xl text-transparent'>
                        Tham gia phòng nhạc
                      </DialogTitle>
                      <DialogDescription className='text-white/70'>
                        Nhập mã phòng để bắt đầu gửi nhạc yêu thích và lời nhắn
                      </DialogDescription>
                    </DialogHeader>
                    <div className='mt-4 gap-6'>
                      <Label htmlFor='room-code' className='mb-3 text-white/90'>
                        Mã phòng
                      </Label>
                      <div className='flex gap-2'>
                        <Input
                          id='room-code'
                          placeholder='Nhập mã phòng (VD: ABCD-1234)'
                          value={joinRoomCode}
                          onChange={(e) =>
                            setJoinRoomCode(e.target.value.toUpperCase())
                          }
                          className='flex-1 border-white/20 bg-white/10 tracking-wider text-white placeholder:text-white/50 focus:border-purple-400'
                          onKeyDown={(e) =>
                            e.key === 'Enter' && handleJoinRoom()
                          }
                        />
                        <Button
                          variant='gradient'
                          className='w-fit'
                          onClick={handleJoinRoom}
                          disabled={isJoining || !joinRoomCode.trim()}
                        >
                          {isJoining ? 'Đang tham gia...' : 'Tham gia'}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <SignedOut>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant='glass-outline'
                        size='xl'
                        className='group'
                      >
                        Tạo phòng nhạc mới
                        <Plus className='ml-2 h-5 w-5 transition-colors duration-200 group-hover:text-yellow-400' />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className='border-white/20 bg-slate-900/95 text-white backdrop-blur-xl sm:max-w-[450px]'>
                      <DialogHeader>
                        <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-2xl text-transparent'>
                          Đăng nhập để tạo phòng
                        </DialogTitle>
                        <DialogDescription className='text-white/70'>
                          Bạn cần đăng nhập để tạo và quản lý phòng nhạc của
                          riêng mình
                        </DialogDescription>
                      </DialogHeader>
                      <div className='flex flex-col gap-4 py-6'>
                        <SignInButton mode='modal' forceRedirectUrl='/app'>
                          <Button
                            className='w-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600'
                            size='lg'
                          >
                            <LogIn className='mr-2 h-5 w-5' />
                            Đăng nhập với Google
                          </Button>
                        </SignInButton>
                        <p className='text-center text-sm text-white/60'>
                          Sau khi đăng nhập, bạn có thể tạo phòng nhạc và quản
                          lý các yêu cầu từ người tham gia
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </SignedOut>
                <SignedIn>
                  <Button
                    variant='glass-outline'
                    size='xl'
                    className='group'
                    asChild
                  >
                    <Link href='/app'>
                      Tạo phòng nhạc mới
                      <Plus className='ml-2 h-5 w-5 transition-colors duration-200 group-hover:text-yellow-400' />
                    </Link>
                  </Button>
                </SignedIn>
              </div>

              {/* Stats */}
              <div className='mt-16 flex flex-wrap justify-center gap-8 border-t border-white/10 pt-8'>
                <div className='text-center'>
                  <div className='text-3xl font-bold text-white'>10K+</div>
                  <div className='text-sm text-white/60'>Bài hát đã phát</div>
                </div>
                <div className='text-center'>
                  <div className='text-3xl font-bold text-white'>500+</div>
                  <div className='text-sm text-white/60'>
                    Phòng nhạc đang hoạt động
                  </div>
                </div>
                <div className='text-center'>
                  <div className='text-3xl font-bold text-white'>50K+</div>
                  <div className='text-sm text-white/60'>
                    Người dùng tham gia
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id='features' className='w-full py-20 md:py-32'>
          <div className='container mx-auto px-4 md:px-6'>
            <div className='mb-16 flex flex-col items-center justify-center space-y-4 text-center'>
              <Badge className='border-purple-500/30 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300'>
                Tính năng nổi bật
              </Badge>
              <h2 className='text-4xl font-bold tracking-tighter text-white sm:text-5xl'>
                Trải nghiệm{' '}
                <span className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent'>
                  tương tác
                </span>{' '}
                hoàn hảo
              </h2>
              <p className='max-w-[900px] text-xl text-white/70'>
                Mọi thứ bạn cần để tạo ra những phòng nhạc đầy cảm xúc và kết
                nối với mọi người
              </p>
            </div>

            <div className='mx-auto grid max-w-6xl gap-8 lg:grid-cols-3'>
              <Card className='group relative overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-purple-500/50'>
                <div className='absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>
                <CardHeader className='relative'>
                  <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 transition-transform duration-300 group-hover:scale-110'>
                    <Youtube className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-2xl text-white'>
                    Gửi nhạc dễ dàng
                  </CardTitle>
                </CardHeader>
                <CardContent className='relative'>
                  <CardDescription className='text-lg leading-relaxed text-white/70'>
                    Chỉ cần paste link YouTube và thêm lời nhắn ý nghĩa. Đơn
                    giản, nhanh chóng, không cần đăng ký phức tạp.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className='group relative overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-500/50'>
                <div className='absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>
                <CardHeader className='relative'>
                  <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 transition-transform duration-300 group-hover:scale-110'>
                    <CheckCircle className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-2xl text-white'>
                    Quản lý dễ dàng
                  </CardTitle>
                </CardHeader>
                <CardContent className='relative'>
                  <CardDescription className='text-lg leading-relaxed text-white/70'>
                    Chủ phòng có dashboard mạnh mẽ để duyệt, sắp xếp và quyết
                    định phát những bài hát phù hợp nhất cho không gian chung.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className='group relative overflow-hidden border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-pink-500/50'>
                <div className='absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>
                <CardHeader className='relative'>
                  <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 transition-transform duration-300 group-hover:scale-110'>
                    <MessageCircle className='h-8 w-8 text-white' />
                  </div>
                  <CardTitle className='text-2xl text-white'>
                    Lời nhắn ý nghĩa
                  </CardTitle>
                </CardHeader>
                <CardContent className='relative'>
                  <CardDescription className='text-lg leading-relaxed text-white/70'>
                    Mỗi bài hát đi kèm lời nhắn từ trái tim, tạo kết nối cảm xúc
                    sâu sắc giữa mọi người trong phòng nhạc.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id='how-it-works' className='relative w-full py-20 md:py-32'>
          <div className='absolute inset-0 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 backdrop-blur-3xl'></div>
          <div className='relative container mx-auto px-4 md:px-6'>
            <div className='mb-16 flex flex-col items-center justify-center space-y-4 text-center'>
              <Badge className='border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300'>
                Quy trình đơn giản
              </Badge>
              <h2 className='text-4xl font-bold tracking-tighter text-white sm:text-5xl'>
                Chỉ với{' '}
                <span className='bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent'>
                  3 bước
                </span>{' '}
                đơn giản
              </h2>
              <p className='max-w-[900px] text-xl text-white/70'>
                Bắt đầu trải nghiệm âm nhạc tương tác ngay lập tức
              </p>
            </div>

            <div className='mx-auto grid max-w-6xl gap-12 lg:grid-cols-3'>
              <div className='group flex flex-col items-center space-y-6 text-center'>
                <div className='relative'>
                  <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 opacity-50 blur-lg transition-opacity duration-300 group-hover:opacity-75'></div>
                  <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-purple-600 text-3xl font-bold text-white shadow-2xl transition-transform duration-300 group-hover:scale-110'>
                    1
                  </div>
                </div>
                <div className='space-y-3'>
                  <h3 className='text-2xl font-bold text-white'>
                    Tham gia phòng
                  </h3>
                  <p className='max-w-sm text-lg leading-relaxed text-white/70'>
                    Nhập mã phòng do bạn bè chia sẻ để tham gia vào không gian
                    âm nhạc chung cùng nhau
                  </p>
                </div>
              </div>

              <div className='group flex flex-col items-center space-y-6 text-center'>
                <div className='relative'>
                  <div className='absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 opacity-50 blur-lg transition-opacity duration-300 group-hover:opacity-75'></div>
                  <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-3xl font-bold text-white shadow-2xl transition-transform duration-300 group-hover:scale-110'>
                    2
                  </div>
                </div>
                <div className='space-y-3'>
                  <h3 className='text-2xl font-bold text-white'>Gửi yêu cầu</h3>
                  <p className='max-w-sm text-lg leading-relaxed text-white/70'>
                    Paste link YouTube yêu thích và viết lời nhắn ý nghĩa gửi
                    đến mọi người trong phòng
                  </p>
                </div>
              </div>

              <div className='group flex flex-col items-center space-y-6 text-center'>
                <div className='relative'>
                  <div className='absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 opacity-50 blur-lg transition-opacity duration-300 group-hover:opacity-75'></div>
                  <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-pink-600 text-3xl font-bold text-white shadow-2xl transition-transform duration-300 group-hover:scale-110'>
                    3
                  </div>
                </div>
                <div className='space-y-3'>
                  <h3 className='text-2xl font-bold text-white'>Thưởng thức</h3>
                  <p className='max-w-sm text-lg leading-relaxed text-white/70'>
                    Chủ phòng duyệt và phát nhạc cùng với lời nhắn, tạo nên
                    những khoảnh khắc đặc biệt cho cả phòng
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className='relative w-full py-20 md:py-32'>
          <div className='absolute inset-0 bg-gradient-to-r from-slate-900/50 to-purple-900/50'></div>
          <div className='relative container mx-auto px-4 md:px-6'>
            <div className='flex flex-col items-center justify-center space-y-8 text-center'>
              <div className='space-y-6'>
                <div className='mb-4 flex items-center justify-center space-x-2'>
                  <Star className='h-6 w-6 fill-current text-yellow-400' />
                  <Star className='h-6 w-6 fill-current text-yellow-400' />
                  <Star className='h-6 w-6 fill-current text-yellow-400' />
                  <Star className='h-6 w-6 fill-current text-yellow-400' />
                  <Star className='h-6 w-6 fill-current text-yellow-400' />
                </div>
                <h2 className='text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl'>
                  Sẵn sàng tạo nên{' '}
                  <span className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent'>
                    điều kỳ diệu
                  </span>
                  ?
                </h2>
                <p className='mx-auto max-w-[700px] text-xl leading-relaxed text-white/70'>
                  Hãy bắt đầu hành trình tạo ra những phòng nhạc độc đáo và kết
                  nối với bạn bè qua âm nhạc với{' '}
                  <span className='font-semibold text-purple-300'>TekPlay</span>{' '}
                  ngay hôm nay
                </p>
              </div>

              <div className='flex flex-col gap-6 sm:flex-row'>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant='gradient-cta' size='xl'>
                      <Radio className='mr-3 h-6 w-6' />
                      Bắt đầu ngay
                      <Sparkles className='ml-3 h-6 w-6 transition-transform duration-300 group-hover:rotate-12' />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className='border-white/20 bg-slate-900/95 text-white backdrop-blur-xl sm:max-w-[500px]'>
                    <DialogHeader>
                      <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-2xl text-transparent'>
                        Chọn vai trò của bạn
                      </DialogTitle>
                      <DialogDescription className='text-lg text-white/70'>
                        Bạn muốn tham gia TekPlay như thế nào?
                      </DialogDescription>
                    </DialogHeader>
                    <div className='grid gap-4 py-6'>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            className='h-16 w-full justify-start border-purple-500/30 bg-gradient-to-r from-purple-500/20 to-transparent hover:from-purple-500/30'
                            variant='glass-outline'
                          >
                            <Users className='mr-4 h-6 w-6' />
                            <div className='text-left'>
                              <div className='font-semibold'>
                                Tham gia phòng nhạc
                              </div>
                              <div className='text-sm text-white/60'>
                                Muốn gửi nhạc yêu thích và lời nhắn
                              </div>
                            </div>
                          </Button>
                        </DialogTrigger>
                        <DialogContent className='border-white/20 bg-slate-900/95 text-white backdrop-blur-xl sm:max-w-[450px]'>
                          <DialogHeader>
                            <DialogTitle className='bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-2xl text-transparent'>
                              Tham gia phòng nhạc
                            </DialogTitle>
                            <DialogDescription className='text-white/70'>
                              Nhập mã phòng để bắt đầu gửi nhạc yêu thích
                            </DialogDescription>
                          </DialogHeader>
                          <div className='mt-4 gap-6'>
                            <Label
                              htmlFor='room-code-cta'
                              className='mb-3 text-white/90'
                            >
                              Mã phòng
                            </Label>
                            <div className='flex gap-2'>
                              <Input
                                id='room-code-cta'
                                placeholder='Nhập mã phòng (VD: ABCD-1234)'
                                value={joinRoomCode}
                                onChange={(e) =>
                                  setJoinRoomCode(e.target.value.toUpperCase())
                                }
                                className='flex-1 border-white/20 bg-white/10 tracking-wider text-white placeholder:text-white/50 focus:border-purple-400'
                                onKeyDown={(e) =>
                                  e.key === 'Enter' && handleJoinRoom()
                                }
                              />
                              <Button
                                variant='gradient'
                                className='w-fit'
                                onClick={handleJoinRoom}
                                disabled={isJoining || !joinRoomCode.trim()}
                              >
                                {isJoining ? 'Đang tham gia...' : 'Tham gia'}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <SignedOut>
                        <SignInButton mode='modal' forceRedirectUrl='/app'>
                          <Button
                            className='h-16 w-full justify-start border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-transparent hover:from-cyan-500/30'
                            variant='glass-outline'
                          >
                            <Headphones className='mr-4 h-6 w-6' />
                            <div className='text-left'>
                              <div className='font-semibold'>
                                Tạo phòng nhạc
                              </div>
                              <div className='text-sm text-white/60'>
                                Đăng nhập để tạo và quản lý phòng
                              </div>
                            </div>
                          </Button>
                        </SignInButton>
                      </SignedOut>
                      <SignedIn>
                        <Button
                          className='h-16 w-full justify-start border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-transparent hover:from-cyan-500/30'
                          variant='glass-outline'
                          asChild
                        >
                          <Link href='/app'>
                            <Headphones className='mr-4 h-6 w-6' />
                            <div className='text-left'>
                              <div className='font-semibold'>
                                Tạo phòng nhạc
                              </div>
                              <div className='text-sm text-white/60'>
                                Muốn tạo và quản lý phòng nhạc riêng
                              </div>
                            </div>
                          </Link>
                        </Button>
                      </SignedIn>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id='contact'
        className='relative z-10 flex w-full shrink-0 flex-col items-center gap-2 border-t border-white/20 bg-white/5 px-4 py-8 backdrop-blur-md sm:flex-row md:px-6'
      >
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
            href='#'
            className='text-sm text-white/60 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Điều khoản sử dụng
          </Link>
          <Link
            href='#'
            className='text-sm text-white/60 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Chính sách bảo mật
          </Link>
          <Link
            href='#'
            className='text-sm text-white/60 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline'
          >
            Hỗ trợ
          </Link>
        </nav>
      </footer>
    </div>
  );
}
