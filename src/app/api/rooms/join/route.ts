import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

// POST /api/rooms/join - Join a room by code
export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json(
        { error: 'Room code is required' },
        { status: 400 }
      );
    }

    const room = await prisma.liveRoom.findUnique({
      where: { code: code.toUpperCase() },
      include: {
        owner: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatarUrl: true
          }
        }
      }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Room is not active' },
        { status: 400 }
      );
    }

    // Check if user is blocked from this room
    const blockedUser = await prisma.blockedUser.findUnique({
      where: {
        roomId_userId: {
          roomId: room.id,
          userId: userId
        }
      }
    });

    if (blockedUser) {
      return NextResponse.json(
        { error: 'You are blocked from this room' },
        { status: 403 }
      );
    }

    // For now, we just return the room data
    // In a full implementation, you might want to track room participants
    return NextResponse.json(room);
  } catch (error) {
    console.error('Join room error:', error);
    return NextResponse.json({ error: 'Failed to join room' }, { status: 500 });
  }
}
