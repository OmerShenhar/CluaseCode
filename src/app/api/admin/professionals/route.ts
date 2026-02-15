import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const professionals = await prisma.professional.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(professionals);
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id, status, ...updateData } = await req.json();

  const professional = await prisma.professional.update({
    where: { id },
    data: { status, ...updateData },
  });

  return NextResponse.json(professional);
}
