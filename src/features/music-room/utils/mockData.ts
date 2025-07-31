import type { Room, CurrentSong, Song, User, JoinRequest } from './types';

export const mockRoom: Room = {
  id: 'ABC123',
  name: '🔥 Lofi Night Chill',
  host: 'StreamerPro',
  currentUser: {
    role: 'host', // host, moderator, participant
    nickname: 'StreamerPro'
  },
  settings: {
    requireApproval: true,
    allowAnonymous: true,
    allowChat: true
  }
};

export const mockCurrentSong: CurrentSong = {
  id: '1',
  title: 'Lofi Hip Hop - Chill Beats',
  requester: 'MusicLover123',
  thumbnail: 'https://i1.sndcdn.com/artworks-000659144398-tjjnyk-t500x500.jpg',
  duration: 180,
  currentTime: 45,
  repeatCount: 1,
  message: 'Chill cùng nhau nào! 🎧',
  status: 'approved',
  youtube_url:
    'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
};

export const mockSongs: Song[] = [
  // Pending songs
  {
    id: '2',
    title: 'Jazz Cafe - Smooth Evening',
    requester: 'JazzFan',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🎷',
    message: 'Bài này hay lắm, mọi người nghe thử!',
    repeatCount: 1,
    status: 'pending',
    youtube_url: 'https://www.youtube.com/watch?v=xuP4g7IDgDM'
  },
  {
    id: '3',
    title: 'Rain Sounds for Sleep',
    requester: 'Anonymous',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🌧️',
    message: 'Thư giãn một chút',
    repeatCount: 2,
    status: 'pending',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '4',
    title: 'City Pop Vibes - Tokyo Night',
    requester: 'RetroLover',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🌃',
    message: 'Nhạc Nhật này chill phết!',
    repeatCount: 1,
    status: 'pending',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '5',
    title: 'K-Pop Dance Mix',
    requester: 'KpopFan2024',
    thumbnail: '/placeholder.svg?height=80&width=80&text=💃',
    message: 'Đâm mạnh đi nào! 🔥',
    repeatCount: 3,
    status: 'pending',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },

  // Approved songs
  {
    id: '6',
    title: 'Study Music - Focus Beats',
    requester: 'StudentLife',
    thumbnail: '/placeholder.svg?height=80&width=80&text=📚',
    message: 'Học bài cùng nhau!',
    repeatCount: 1,
    status: 'approved',
    youtube_url: 'https://www.youtube.com/watch?v=xuP4g7IDgDM'
  },
  {
    id: '7',
    title: 'Synthwave Nights',
    requester: 'RetroGamer',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🌆',
    message: 'Nostalgic vibes ✨',
    repeatCount: 1,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '8',
    title: 'Anime OST Collection',
    requester: 'AnimeWeeb',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🗾',
    message: 'Nhạc phim hoạt hình hay nhất!',
    repeatCount: 2,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '9',
    title: 'Acoustic Guitar Chill',
    requester: 'GuitarMaster',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🎸',
    message: 'Tiếng guitar du dương',
    repeatCount: 1,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '10',
    title: 'EDM Festival Hits',
    requester: 'PartyAnimal',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🎉',
    message: 'Drop the bass! 🎧',
    repeatCount: 1,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '11',
    title: 'Vietnamese Indie Rock',
    requester: 'VNMusicLover',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🇻🇳',
    message: 'Support nhạc Việt nào!',
    repeatCount: 1,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '12',
    title: 'Classical Piano Masterpieces',
    requester: 'PianoMaestro',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🎹',
    message: 'Chopin và Beethoven ❤️',
    repeatCount: 1,
    status: 'approved',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },

  // Played songs
  {
    id: '13',
    title: 'Morning Coffee Jazz',
    requester: 'CoffeeLover',
    thumbnail: '/placeholder.svg?height=80&width=80&text=☕',
    message: 'Chào buổi sáng!',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '14',
    title: 'Hip Hop Golden Era',
    requester: 'OldSchoolHead',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🎤',
    message: 'Back to the roots',
    repeatCount: 2,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '15',
    title: 'Bossa Nova Sunset',
    requester: 'BrazilianVibe',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🌅',
    message: 'Garota de Ipanema vibes',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '16',
    title: 'Rock Ballads Collection',
    requester: 'RockLegend',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🤘',
    message: 'Những bản ballad bất hủ',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '17',
    title: 'Future Bass Melodic',
    requester: 'BassHead',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🔊',
    message: 'Melodic drops tuyệt vời',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '18',
    title: 'Chinese Pop Hits',
    requester: 'CPOPFan',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🏮',
    message: 'Mandarin music is life',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '19',
    title: 'Ambient Nature Sounds',
    requester: 'MeditationMaster',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🌿',
    message: 'Thiền định với thiên nhiên',
    repeatCount: 3,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '20',
    title: 'Trap Nation Bangers',
    requester: 'TrapKing',
    thumbnail: '/placeholder.svg?height=80&width=80&text=👑',
    message: 'Hard trap beats only! 🔥',
    repeatCount: 2,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  },
  {
    id: '21',
    title: 'Disney Songs Acoustic',
    requester: 'DisneyFan',
    thumbnail: '/placeholder.svg?height=80&width=80&text=🏰',
    message: 'Childhood memories ✨',
    repeatCount: 1,
    status: 'played',
    youtube_url:
      'https://www.youtube.com/watch?v=CL13X-8o4h0&list=RDCL13X-8o4h0&start_radio=1'
  }
];

export const mockUsers: User[] = [
  { id: '1', nickname: 'StreamerPro', role: 'host', online: true },
  { id: '2', nickname: 'MusicLover123', role: 'participant', online: true },
  { id: '3', nickname: 'JazzFan', role: 'moderator', online: true },
  { id: '4', nickname: 'StudentLife', role: 'participant', online: true },
  { id: '5', nickname: 'RetroLover', role: 'participant', online: true },
  { id: '6', nickname: 'KpopFan2024', role: 'participant', online: true },
  { id: '7', nickname: 'AnimeWeeb', role: 'participant', online: true },
  { id: '8', nickname: 'GuitarMaster', role: 'participant', online: false },
  { id: '9', nickname: 'PartyAnimal', role: 'participant', online: false },
  { id: '10', nickname: 'VNMusicLover', role: 'participant', online: true },
  { id: '11', nickname: 'PianoMaestro', role: 'participant', online: false },
  { id: '12', nickname: 'CoffeeLover', role: 'participant', online: true },
  { id: '13', nickname: 'BassHead', role: 'moderator', online: true },
  { id: '14', nickname: 'RetroGamer', role: 'participant', online: false }
];

export const mockJoinRequests: JoinRequest[] = [
  {
    id: 'req1',
    nickname: 'NewMusicFan',
    requestedAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    message: 'Xin chào! Mình muốn join phòng nghe nhạc chill cùng mọi người!'
  },
  {
    id: 'req2',
    nickname: 'BeatsLover2024',
    requestedAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    message: 'Phòng nhạc này có vẻ hay, cho mình tham gia được không?'
  },
  {
    id: 'req3',
    nickname: 'ChillVibes',
    requestedAt: new Date(Date.now() - 1 * 60 * 1000) // 1 minute ago
  },
  {
    id: 'req4',
    nickname: 'MelodySeeker',
    requestedAt: new Date(Date.now() - 30 * 1000), // 30 seconds ago
    message: 'Hi everyone! Can I join this awesome music room? 🎵'
  }
];
