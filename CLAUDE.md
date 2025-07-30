# TekPlay - Live Music Request App

## Project Overview
TekPlay is a web-based live music request app where viewers submit YouTube song links during livestreams. Streamers manage a shared playlist, approve requests, and play songs seamlessly with YouTube Player integration.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, TailwindCSS, shadcn/ui
- **Authentication**: Clerk (required for all users)
- **Database**: PostgreSQL with Prisma ORM
- **Media Player**: YouTube IFrame Player API
- **State Management**: Zustand
- **Real-time**: Optional WebSocket for future iterations

## Architecture & Routing

### Route Structure (Google Meet-style)
- `/` - Landing page with Clerk authentication
- `/app` - Dashboard to join room (code) or create new room
- `/[code]` - Shared room interface (UI differs by role)

### User Roles
**Streamer (Room Owner)**:
- Create multiple rooms with unique codes
- Approve/reject/skip/pin song requests
- Reorder playlist with drag & drop
- Control YouTube player with auto-play next
- Block viewers from submitting
- View room stats and history

**Viewer**:
- Join rooms via room code
- Submit YouTube links with optional messages
- Track request status (pending/approved/playing/done)
- Cannot submit if blocked by streamer

## Core Features

### Song Request System
- Viewers submit YouTube URLs via `POST /api/rooms/[code]/submit`
- System validates user isn't blocked
- Requests show status: pending → approved → playing → done

### Playlist Management
- Drag-and-drop reordering for streamers
- Song states: approved, rejected, skipped, pinned
- Auto-advance to next song on completion
- Resume from last position on reload

### YouTube Player Integration
- IFrame Player API integration
- Auto-play next song on video end
- Handle autoplay restrictions with user prompt
- Track current playing song

### User Management
- Block system per room (streamer can block specific viewers)
- Feedback system for bugs/suggestions/comments
- Global feedback via `POST /api/feedback`

## Database Schema (Prisma Models)

### Core Tables
- `User` - Clerk integration, profiles, roles
- `LiveRoom` - Rooms with unique codes and owner
- `SongRequest` - Song submissions per room/viewer
- `PlaylistItem` - Reorderable queue management
- `BlockedUser` - Room-specific user blocks
- `UserFeedback` - Global feedback collection

## Development Commands

### Setup
```bash
pnpm install
pnpm run db:generate
pnpm run db:push
```

### Development
```bash
pnpm run dev          # Start development server
pnpm run build        # Build for production
pnpm run lint         # Run ESLint
pnpm run typecheck    # TypeScript checking
```

### Database
```bash
pnpm run db:studio    # Open Prisma Studio
pnpm run db:push      # Push schema changes
pnpm run db:generate  # Generate Prisma client
```

## MVP Implementation Checklist

### Authentication & Routing
- [ ] Clerk login integration
- [ ] Landing page (`/`) with authentication
- [ ] Dashboard (`/app`) with join/create room
- [ ] Shared room interface (`/[code]`)

### Core Functionality
- [ ] Prisma schema implementation
- [ ] Song submission system (viewers)
- [ ] Playlist management (streamers)
- [ ] YouTube Player integration
- [ ] Auto-play next functionality
- [ ] User blocking system
- [ ] Feedback form

### Optional Post-MVP
- [ ] Room statistics
- [ ] User profile pages
- [ ] WebSocket real-time updates
- [ ] Advanced playlist features

## Key Implementation Notes

1. **Room Code System**: Generate unique codes for each room (like Google Meet)
2. **Role Detection**: Use `room.ownerId === currentUser.id` to determine UI
3. **State Management**: Zustand for client-side state, consider WebSocket for real-time
4. **YouTube API**: Handle autoplay restrictions and player state
5. **Database Relations**: Ensure proper foreign key relationships in Prisma schema

## Security Considerations
- All routes require Clerk authentication
- Validate room ownership for streamer actions
- Sanitize YouTube URLs and user input
- Implement rate limiting for song submissions
- Secure API endpoints with proper authorization

This project follows modern React/Next.js patterns with a focus on real-time collaboration and media playback.