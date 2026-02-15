import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth-helpers';
import { recalculateProfessionalRating } from '@/lib/utils';
import { z } from 'zod';

const createReviewSchema = z.object({
  professionalId: z.string().min(1),
  rating: z.number().int().min(1).max(10),
  text: z.string().min(1),
  isAnonymous: z.boolean().optional().default(false),
});

export async function GET(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const professionalId = searchParams.get('professionalId');

  if (!professionalId) {
    return NextResponse.json({ error: 'professionalId required' }, { status: 400 });
  }

  const isAdmin = (session!.user as any).role === 'admin';

  const reviews = await prisma.review.findMany({
    where: {
      professionalId,
      ...(!isAdmin ? { isHidden: false } : {}),
    },
    include: {
      user: {
        select: { id: true, name: true, image: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  // Mask anonymous reviews for non-admin users
  const userId = (session!.user as any).id;
  const maskedReviews = reviews.map((review) => {
    if (review.isAnonymous && !isAdmin && review.userId !== userId) {
      return {
        ...review,
        user: { id: 'anonymous', name: 'מעצב/ת אנונימי/ת', image: null },
        userId: 'anonymous',
      };
    }
    return review;
  });

  return NextResponse.json(maskedReviews);
}

export async function POST(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const body = await req.json();
  const parsed = createReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
  }

  const review = await prisma.review.create({
    data: {
      ...parsed.data,
      userId: (session!.user as any).id,
    },
  });

  await recalculateProfessionalRating(parsed.data.professionalId);

  return NextResponse.json(review, { status: 201 });
}
