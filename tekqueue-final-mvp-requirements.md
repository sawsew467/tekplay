# 🎧 TekPlay – Finalized MVP Requirements

> TekPlay is a web-based live music request app where viewers submit YouTube song links during livestreams. Streamers manage a shared playlist, approve requests, and play songs seamlessly with YouTube Player integration.

---

## ✅ 1. Project Structure

- **Frontend**: Next.js (App Router), TailwindCSS, shadcn/ui
- **Auth**: Clerk (login required)
- **DB**: PostgreSQL (via Prisma ORM)
- **ORM**: Prisma
- **Playback**: YouTube IFrame Player API
- **Realtime**: Zustand (or optional WebSocket later)

---

## 🔐 2. Routing Model (Google Meet–like)

| Route     | Description                                                 |
| --------- | ----------------------------------------------------------- |
| `/`       | Landing page with login (Clerk)                             |
| `/app`    | Authenticated dashboard: enter room code or create new room |
| `/[code]` | Room interface (both streamer & viewer use same route)      |

- `code` is a unique room code (like Google Meet)
- Viewer and Streamer UI are determined based on `room.ownerId === currentUser.id`

---

## 👥 3. Roles

### Streamer (Room Owner)

- Can create multiple rooms
- Inside `/[code]`:
  - Approve / reject / skip / pin song requests
  - Reorder playlist (drag & drop)
  - Use embedded YouTube player (auto play next)
  - Block viewer from submitting
- Can see stats/history per room
- May have a `/app` dashboard to list all created rooms

### Viewer

- Can join a room via `/[code]`
- Must be logged in (Clerk)
- Can:
  - Submit YouTube song links with optional message
  - See request status (`pending`, `approved`, `playing`, `done`)
  - Cannot submit if blocked

---

## 🧩 4. Features

### Submit Song (Viewer)

- Input YouTube URL + optional message
- API: `POST /api/rooms/[code]/submit`
- System checks if viewer is blocked

### Playlist Management (Streamer)

- Drag to reorder songs
- Mark as:
  - Approved (queued)
  - Rejected (discarded)
  - Skipped (played but ignored)
  - Pinned (move to top)
- API auto-updates playlist state

### Player

- YouTube IFrame Player integration
- Tracks `isCurrent` song
- Auto-plays next on video end
- Resumes from last song on reload
- Prompts “Click to start” if autoplay blocked

### Blocked Viewer

- Streamer can block viewers (1 per room)
- Prevents submission to that specific room

### Feedback System

- Global feedback form (can float or in `/feedback`)
- Logged-in users can submit:
  - Bug
  - Suggestion
  - Comment
- API: `POST /api/feedback`
- Stores `userId`, type, message, context

---

## 🧠 5. Prisma Models Summary

Tables:

- `User` (Clerk ID, profile, role)
- `LiveRoom` (room with `code`, `ownerId`)
- `SongRequest` (per room, linked to viewer)
- `PlaylistItem` (reorderable queue)
- `BlockedUser` (roomId + userId)
- `UserFeedback` (global feedback table)

---

## 🧪 6. MVP Implementation Checklist

- [ ] Clerk login integration
- [ ] Route: `/` with landing page
- [ ] Route: `/app` with join/create
- [ ] Route: `/[code]` shared interface
- [ ] Prisma schema ready
- [ ] Viewer submits song
- [ ] Streamer manages playlist
- [ ] Auto YouTube play next
- [ ] Block viewer from room
- [ ] Feedback form
- [ ] Room stats, profile page (optional post-MVP)

---

## 📦 Suggested Next Steps

1. Scaffold project from:
   `https://github.com/Kiranism/next-shadcn-dashboard-starter`
2. Remove NextAuth, install Clerk
3. Apply this routing & schema
4. Implement `/app` + `/[code]` structure
5. Start wiring real-time song handling logic

Let’s launch TekPlay! 🎶
