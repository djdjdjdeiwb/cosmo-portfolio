import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import ContactEmail from '@/components/email-template';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;
    // 开发测试期间，From 必须是 onboarding@resend.dev，To 必须是你注册 Resend 的邮箱
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: process.env.MY_EMAIL as string, 
      subject: `Portfolio Signal from ${name}`,
      react: ContactEmail({ name, email, message }),
    });
    return NextResponse.json(data);
  } catch (error) { 
    console.error('Email sending error:', error);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}