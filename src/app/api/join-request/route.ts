import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendAdminNotification } from '@/lib/email';
import { z } from 'zod';

const joinRequestSchema = z.object({
  name: z.string().min(1),
  professionType: z.string().min(1),
  phone: z.string().min(1),
  area: z.string().min(1),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = joinRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
  }

  const request = await prisma.joinRequest.create({ data: parsed.data });

  await sendAdminNotification(
    'בקשת הצטרפות חדשה מבעל מקצוע',
    `<div dir="rtl">
      <h2>בקשת הצטרפות חדשה</h2>
      <p><strong>שם:</strong> ${parsed.data.name}</p>
      <p><strong>מקצוע:</strong> ${parsed.data.professionType}</p>
      <p><strong>אזור:</strong> ${parsed.data.area}</p>
      <p><strong>טלפון:</strong> ${parsed.data.phone}</p>
      ${parsed.data.message ? `<p><strong>הודעה:</strong> ${parsed.data.message}</p>` : ''}
    </div>`
  );

  return NextResponse.json(request, { status: 201 });
}
