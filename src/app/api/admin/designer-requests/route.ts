import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const requests = await prisma.designerJoinRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(requests);
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id, status } = await req.json();

  const request = await prisma.designerJoinRequest.update({
    where: { id },
    data: { status },
  });

  // If approved, create user with designer role
  if (status === 'approved') {
    await prisma.user.upsert({
      where: { email: request.email },
      update: { role: 'designer' },
      create: {
        name: request.name,
        email: request.email,
        role: 'designer',
      },
    });
  }

  return NextResponse.json(request);
}
