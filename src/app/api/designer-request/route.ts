import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendAdminNotification } from '@/lib/email';
import { z } from 'zod';

const designerRequestSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  portfolioLink: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = designerRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
  }

  const request = await prisma.designerJoinRequest.create({ data: parsed.data });

  await sendAdminNotification(
    'בקשת הצטרפות חדשה ממעצב/ת',
    `<div dir="rtl">
      <h2>בקשת הצטרפות מעצב/ת חדשה</h2>
      <p><strong>שם:</strong> ${parsed.data.name}</p>
      <p><strong>אימייל:</strong> ${parsed.data.email}</p>
      ${parsed.data.portfolioLink ? `<p><strong>פורטפוליו:</strong> ${parsed.data.portfolioLink}</p>` : ''}
      ${parsed.data.message ? `<p><strong>הודעה:</strong> ${parsed.data.message}</p>` : ''}
    </div>`
  );

  return NextResponse.json(request, { status: 201 });
}
