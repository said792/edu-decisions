import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'جميع الحقول مطلوبة' },
        { status: 400 }
      );
    }

    const response = await resend.emails.send({
      from: 'Academy <onboarding@resend.dev>',
      to: ['saidsadik879@gmail.com'],
      subject: `رسالة جديدة من الموقع: ${subject}`,
      html: `
        <h1>رسالة جديدة من نموذج التواصل</h1>
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>البريد:</strong> ${email}</p>
        <p><strong>الموضوع:</strong> ${subject}</p>
        <p><strong>الرسالة:</strong> ${message}</p>
      `,
    });

    if (response.error) {
      throw new Error(response.error.message);
    }

    await resend.emails.send({
      from: 'Academy <onboarding@resend.dev>',
      to: [email],
      subject: 'تم استلام رسالتك',
      html: `
        <h2>شكرًا لتواصلك معنا</h2>
        <p>أهلاً ${name}</p>
        <p>تم استلام رسالتك وسنرد عليك قريبًا.</p>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return NextResponse.json(
      { error: 'فشل إرسال الرسالة' },
      { status: 500 }
    );
  }
}