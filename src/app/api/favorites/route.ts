import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth-helpers';

export async function GET() {
  const { error, session } = await requireAuth();
  if (error) return error;

  const userId = (session!.user as any).id;

  const favorites = await prisma.favorite.findMany({
    where: { userId },
    include: { professional: true },
    orderBy: { professional: { name: 'asc' } },
  });

  return NextResponse.json(favorites);
}

export async function POST(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const { professionalId } = await req.json();
  const userId = (session!.user as any).id;

  const existing = await prisma.favorite.findUnique({
    where: { userId_professionalId: { userId, professionalId } },
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    return NextResponse.json({ favorited: false });
  }

  await prisma.favorite.create({
    data: { userId, professionalId },
  });

  return NextResponse.json({ favorited: true });
}

export async function PATCH(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const { professionalId, personalNotes } = await req.json();
  const userId = (session!.user as any).id;

  const favorite = await prisma.favorite.update({
    where: { userId_professionalId: { userId, professionalId } },
    data: { personalNotes },
  });

  return NextResponse.json(favorite);
}
