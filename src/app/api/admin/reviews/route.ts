import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';
import { recalculateProfessionalRating } from '@/lib/utils';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const reviews = await prisma.review.findMany({
    include: {
      user: { select: { id: true, name: true, email: true } },
      professional: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(reviews);
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id, isHidden } = await req.json();

  const review = await prisma.review.update({
    where: { id },
    data: { isHidden },
  });

  await recalculateProfessionalRating(review.professionalId);

  return NextResponse.json(review);
}
