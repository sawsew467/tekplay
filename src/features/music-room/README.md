# Music Playback Functionality

## Overview

This implementation adds automatic music playback functionality for approved playlists in the music room feature.

## Key Components

### 1. Music Player Service (`utils/musicPlayer.ts`)

- Manages audio playback state and queue
- Handles automatic progression through approved songs
- Supports play, pause, skip, and queue management
- Automatically moves songs from queue to "played" status when finished

### 2. Music Player Hook (`hooks/useMusicPlayer.ts`)

- React hook that provides interface to the music player service
- Manages component state synchronization
- Provides actions: play, pause, skip, queue management

### 3. Updated Components

#### RoomPage (`components/RoomPage.tsx`)

- Integrates music player functionality
- Automatically loads approved songs into playback queue
- Handles song approval workflow (pending → approved → queue)

#### NowPlaying (`components/NowPlaying.tsx`)

- Updated to use music player state
- Shows queue length indicator
- Skip functionality for hosts/moderators

#### SongLists (`components/SongLists.tsx`)

- Added "Play Now" button for approved songs
- Allows adding individual songs to queue

## How It Works

### Automatic Playback Flow:

1. **Load Approved Songs**: When component mounts or approved songs change, they are loaded into the music player queue
2. **Auto-play**: First approved song starts playing automatically
3. **Queue Progression**: When a song ends, the next song in queue plays automatically
4. **Repeat Handling**: Songs with repeatCount > 1 will replay before advancing
5. **Status Updates**: Completed songs are marked as "played" and removed from queue

### Manual Controls:

- **Play/Pause**: Toggle playback of current song
- **Skip**: Skip to next song in queue (host/moderator only)
- **Add to Queue**: Click play button on approved songs to add them to queue
- **Song Approval**: Pending songs can be approved and automatically added to queue

### Queue Management:

- **Visual Indicator**: Shows number of songs in queue
- **Smart Loading**: Approved songs are automatically added to queue
- **Real-time Updates**: Queue updates when songs are approved or manually added

## Audio Implementation Notes

The current implementation includes a complete music player service but uses placeholder audio functionality. To enable actual audio playback:

1. **YouTube Integration**:

   - Use youtube-dl or similar service to extract audio streams
   - Convert YouTube URLs to direct audio URLs
   - Handle CORS and streaming restrictions

2. **Alternative Audio Sources**:

   - Integrate with Spotify Web Playback SDK
   - Support SoundCloud API
   - Add support for direct audio file URLs

3. **Browser Compatibility**:
   - Handle autoplay policies
   - Add fallbacks for different audio formats
   - Implement proper error handling

## Features Implemented

✅ **Automatic Playlist Playback**: Approved songs play in sequence  
✅ **Queue Management**: Add/remove songs from queue  
✅ **Play/Pause Controls**: Toggle playback state  
✅ **Skip Functionality**: Skip to next song (host/moderator)  
✅ **Visual Queue Indicator**: Show queue length  
✅ **Song Status Tracking**: pending → approved → played workflow  
✅ **Repeat Support**: Handle song repeat counts  
✅ **Real-time Updates**: State synchronization across components

## Usage

The music playback functionality is automatically available in any music room with approved songs. Users with host or moderator roles have additional controls like skip functionality.

Songs with `status: 'approved'` will automatically be added to the playback queue and play in sequence.
