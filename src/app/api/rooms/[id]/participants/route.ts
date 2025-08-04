import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

// POST /api/rooms/[id]/participants - Join a room
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();
    const { id: roomId } = await params;
    const body = await request.json();
    const { guestName, role = 'AUDIENCE' } = body;

    // Check if room exists
    const room = await prisma.liveRoom.findUnique({
      where: { id: roomId }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    // If room requires approval and user is not authenticated, reject
    if (room.requireApproval && !userId && !guestName) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Determine participant role
    let participantRole = role;
    if (userId === room.ownerId) {
      participantRole = 'HOST';
    }

    // Check if participant already exists
    const existingParticipant = await prisma.roomParticipant.findFirst({
      where: {
        roomId,
        OR: [
          userId ? { userId } : {},
          guestName ? { guestName } : {}
        ].filter(Boolean)
      }
    });

    let participant;

    if (existingParticipant) {
      // Update existing participant
      participant = await prisma.roomParticipant.update({
        where: { id: existingParticipant.id },
        data: {
          isOnline: true,
          lastActiveAt: new Date(),
          role: participantRole
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatarUrl: true
            }
          }
        }
      });
    } else {
      // Create new participant
      participant = await prisma.roomParticipant.create({
        data: {
          roomId,
          userId: userId || null,
          guestName: guestName || null,
          role: participantRole,
          isOnline: true,
          lastActiveAt: new Date()
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatarUrl: true
            }
          }
        }
      });
    }

    return NextResponse.json(participant);
  } catch (error) {
    console.error('Join room error:', error);
    return NextResponse.json(
      { error: 'Failed to join room' },
      { status: 500 }
    );
  }
}

// DELETE /api/rooms/[id]/participants - Leave a room
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();
    const { id: roomId } = await params;
    const { searchParams } = new URL(request.url);
    const guestName = searchParams.get('guestName');

    // Find and update participant to offline
    const participant = await prisma.roomParticipant.updateMany({
      where: {
        roomId,
        OR: [
          userId ? { userId } : {},
          guestName ? { guestName } : {}
        ].filter(Boolean)
      },
      data: {
        isOnline: false,
        lastActiveAt: new Date()
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Leave room error:', error);
    return NextResponse.json(
      { error: 'Failed to leave room' },
      { status: 500 }
    );
  }
}

// GET /api/rooms/[id]/participants - Get room participants
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: roomId } = await params;

    const participants = await prisma.roomParticipant.findMany({
      where: {
        roomId,
        isOnline: true
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatarUrl: true
          }
        }
      },
      orderBy: [
        { role: 'asc' }, // HOST first, then MODERATOR, then AUDIENCE
        { joinedAt: 'asc' }
      ]
    });

    return NextResponse.json(participants);
  } catch (error) {
    console.error('Get participants error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch participants' },
      { status: 500 }
    );
  }
}