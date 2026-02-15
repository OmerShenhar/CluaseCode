import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helpers';
import { sendBulkEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { subject, content } = await req.json();

  if (!subject || !content) {
    return NextResponse.json({ error: 'Subject and content required' }, { status: 400 });
  }

  const designers = await prisma.user.findMany({
    where: { role: 'designer' },
    select: { email: true },
  });

  const emails = designers.map((d) => d.email).filter(Boolean) as string[];

  const results = await sendBulkEmail(emails, subject, content);

  await prisma.emailCampaign.create({
    data: { subject, content },
  });

  return NextResponse.json({ sent: emails.length, results });
}
