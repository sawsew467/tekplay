import { NextRequest, NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Create or update user in database
    await prisma.user.upsert({
      where: { id: user.id },
      update: {
        username: user.username || user.emailAddresses[0]?.emailAddress || user.id,
        email: user.emailAddresses[0]?.emailAddress,
        displayName: user.firstName && user.lastName 
          ? `${user.firstName} ${user.lastName}` 
          : user.firstName || user.username,
        avatarUrl: user.imageUrl
      },
      create: {
        id: user.id,
        username: user.username || user.emailAddresses[0]?.emailAddress || user.id,
        email: user.emailAddresses[0]?.emailAddress,
        displayName: user.firstName && user.lastName 
          ? `${user.firstName} ${user.lastName}` 
          : user.firstName || user.username,
        avatarUrl: user.imageUrl
      }
    });

    // Generate unique room code
    const generateRoomCode = (): string => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = '';
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result.match(/.{1,4}/g)?.join('-') || result;
    };

    let roomCode: string;
    let attempts = 0;
    const maxAttempts = 10;

    // Ensure room code is unique
    do {
      roomCode = generateRoomCode();
      const existingRoom = await prisma.liveRoom.findUnique({
        where: { code: roomCode }
      });
      if (!existingRoom) break;
      attempts++;
    } while (attempts < maxAttempts);

    if (attempts >= maxAttempts) {
      return NextResponse.json({ error: 'Failed to generate unique room code' }, { status: 500 });
    }

    // Create room
    const room = await prisma.liveRoom.create({
      data: {
        code: roomCode,
        title: `Phòng nhạc của ${user.firstName || user.username}`,
        description: 'Phòng nhạc mới được tạo',
        ownerId: user.id,
        isPublic: true,
        requireApproval: false
      }
    });

    return NextResponse.json({ 
      success: true, 
      room: {
        id: room.id,
        code: room.code,
        title: room.title,
        description: room.description
      }
    });

  } catch (error) {
    console.error('Error creating room:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user's rooms
    const rooms = await prisma.liveRoom.findMany({
      where: { ownerId: user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        code: true,
        title: true,
        description: true,
        status: true,
        createdAt: true,
        _count: {
          select: {
            songRequests: true
          }
        }
      }
    });

    return NextResponse.json({ rooms });

  } catch (error) {
    console.error('Error fetching rooms:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}