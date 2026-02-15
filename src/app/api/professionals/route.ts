import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth-helpers';
import { z } from 'zod';

const createProfessionalSchema = z.object({
  name: z.string().min(1),
  professionType: z.string().min(1),
  phone: z.string().min(1),
  area: z.string().min(1),
  description: z.string().optional(),
  image: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const area = searchParams.get('area') || '';
  const professionType = searchParams.get('professionType') || '';
  const minRating = parseFloat(searchParams.get('minRating') || '0');

  const where: any = { status: 'approved' };

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { professionType: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (area) where.area = { contains: area, mode: 'insensitive' };
  if (professionType) where.professionType = { contains: professionType, mode: 'insensitive' };
  if (minRating > 0) where.averageRating = { gte: minRating };

  const professionals = await prisma.professional.findMany({
    where,
    orderBy: { averageRating: 'desc' },
  });

  return NextResponse.json(professionals);
}

export async function POST(req: NextRequest) {
  const { error, session } = await requireAuth();
  if (error) return error;

  const body = await req.json();
  const parsed = createProfessionalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
  }

  const professional = await prisma.professional.create({
    data: {
      ...parsed.data,
      addedByUserId: (session!.user as any).id,
      status: 'pending',
    },
  });

  return NextResponse.json(professional, { status: 201 });
}
