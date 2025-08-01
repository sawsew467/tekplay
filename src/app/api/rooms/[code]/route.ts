import { NextRequest, NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const roomCode = params.code;
    
    // Find room by code
    const room = await prisma.liveRoom.findUnique({
      where: { code: roomCode },
      include: {
        owner: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatarUrl: true
          }
        },
        songRequests: {
          include: {
            requester: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatarUrl: true
              }
            }
          },
          orderBy: { requestedAt: 'desc' }
        },
        _count: {
          select: {
            songRequests: true
          }
        }
      }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    return NextResponse.json({ room });

  } catch (error) {
    console.error('Error fetching room:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const roomCode = params.code;
    const body = await request.json();
    const { title, description, isPublic, requireApproval } = body;

    // Find room and check ownership
    const room = await prisma.liveRoom.findUnique({
      where: { code: roomCode }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.ownerId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Update room
    const updatedRoom = await prisma.liveRoom.update({
      where: { code: roomCode },
      data: {
        title,
        description,
        isPublic,
        requireApproval
      }
    });

    return NextResponse.json({ 
      success: true, 
      room: {
        id: updatedRoom.id,
        code: updatedRoom.code,
        title: updatedRoom.title,
        description: updatedRoom.description,
        isPublic: updatedRoom.isPublic,
        requireApproval: updatedRoom.requireApproval
      }
    });

  } catch (error) {
    console.error('Error updating room:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const roomCode = params.code;

    // Find room and check ownership
    const room = await prisma.liveRoom.findUnique({
      where: { code: roomCode }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    if (room.ownerId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Delete room (cascade will handle related records)
    await prisma.liveRoom.delete({
      where: { code: roomCode }
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error deleting room:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}