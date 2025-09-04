import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(users);
  } catch (err) {
    console.error('GET /api/users error', err);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json().catch(() => ({}));
    const { email, name } = data || {};
    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }
    const user = await prisma.user.create({ data: { email, name } });
    return NextResponse.json(user, { status: 201 });
  } catch (err: any) {
    console.error('POST /api/users error', err);
    const message = err?.code === 'P2002' ? 'Email already exists' : 'Failed to create user';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
