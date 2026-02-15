import { prisma } from './prisma';

export async function recalculateProfessionalRating(professionalId: string) {
  const result = await prisma.review.aggregate({
    where: {
      professionalId,
      isHidden: false,
    },
    _avg: { rating: true },
    _count: { rating: true },
  });

  await prisma.professional.update({
    where: { id: professionalId },
    data: {
      averageRating: result._avg.rating || 0,
      reviewsCount: result._count.rating,
    },
  });
}

export function generateWhatsAppUrl(phone: string, professionalName: string) {
  const cleanPhone = phone.replace(/\D/g, '');
  const israelPhone = cleanPhone.startsWith('0')
    ? '972' + cleanPhone.slice(1)
    : cleanPhone;
  const message = encodeURIComponent(
    `שלום ${professionalName}, קיבלתי את הפרטים שלך דרך Elephant Design ואשמח לדבר.`
  );
  return `https://wa.me/${israelPhone}?text=${message}`;
}
