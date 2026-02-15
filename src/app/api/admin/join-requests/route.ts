import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const requests = await prisma.joinRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(requests);
}

export async function PATCH(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { id, status } = await req.json();

  const request = await prisma.joinRequest.update({
    where: { id },
    data: { status },
  });

  // If approved, create the professional
  if (status === 'approved') {
    await prisma.professional.create({
      data: {
        name: request.name,
        professionType: request.professionType,
        phone: request.phone,
        area: request.area,
        status: 'approved',
      },
    });
  }

  return NextResponse.json(request);
}
