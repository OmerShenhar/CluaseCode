import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const [
    pendingProfessionals,
    approvedProfessionals,
    totalReviews,
    joinRequests,
    designerRequests,
    whatsappClicks,
  ] = await Promise.all([
    prisma.professional.count({ where: { status: 'pending' } }),
    prisma.professional.count({ where: { status: 'approved' } }),
    prisma.review.count(),
    prisma.joinRequest.count({ where: { status: 'pending' } }),
    prisma.designerJoinRequest.count({ where: { status: 'pending' } }),
    prisma.whatsAppClick.count(),
  ]);

  return NextResponse.json({
    pendingProfessionals,
    approvedProfessionals,
    totalReviews,
    joinRequests,
    designerRequests,
    whatsappClicks,
  });
}
