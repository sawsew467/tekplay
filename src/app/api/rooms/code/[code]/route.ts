import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

// GET /api/rooms/code/[code] - Get a room by code
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { userId } = await auth();
    const { code } = await params;

    // First, check if the room exists and if it allows anonymous users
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
        playlistQueue: {
          include: {
            songRequest: {
              include: {
                requester: {
                  select: {
                    id: true,
                    username: true,
                    displayName: true,
                    avatarUrl: true
                  }
                }
              }
            }
          },
          orderBy: { position: 'asc' }
        },
        participants: {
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
          where: {
            isOnline: true
          },
          orderBy: { joinedAt: 'asc' }
        },
        _count: {
          select: {
            participants: {
              where: {
                isOnline: true
              }
            }
          }
        }
      }
    });

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    // Check if authentication is required
    // If room requires approval (not allowing anonymous), and user is not authenticated
    if (room.requireApproval && !userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    console.log('🚀 ~ GET ~ room:', room);
    return NextResponse.json(room);
  } catch (error) {
    console.error('Get room by code error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch room' },
      { status: 500 }
    );
  }
}
