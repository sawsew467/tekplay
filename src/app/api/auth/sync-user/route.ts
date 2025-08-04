import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    console.log('🚀 ~ POST ~ userId:', userId);

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId }
    });
    console.log('🚀 ~ POST ~ existingUser:', existingUser);

    if (!existingUser) {
      const email = clerkUser.emailAddresses?.[0]?.emailAddress || null;
      const displayName =
        clerkUser.firstName && clerkUser.lastName
          ? `${clerkUser.firstName} ${clerkUser.lastName}`
          : clerkUser.firstName ||
            clerkUser.lastName ||
            clerkUser.username ||
            'Anonymous';

      const user = await prisma.user.create({
        data: {
          id: userId,
          username: clerkUser.username || userId,
          email,
          displayName,
          avatarUrl: clerkUser.imageUrl,
          role: 'USER'
        }
      });

      return NextResponse.json({ user, created: true });
    }

    return NextResponse.json({ user: existingUser, created: false });
  } catch (error) {
    console.error('Error syncing user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
