import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth-helpers';

export async function POST(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const { professionalId } = await req.json();
  const userId = (session!.user as any).id;

  await prisma.whatsAppClick.create({
    data: { professionalId, userId },
  });

  return NextResponse.json({ success: true });
}
