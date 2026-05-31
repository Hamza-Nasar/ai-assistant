import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth-bypass';
import connectDB from '@/lib/mongodb';
import Task from '@/models/Task';

export async function GET() {
  const session = await getAuthSession();

  await connectDB();
  const tasks = await Task.find({ userId: session.user.id }).sort({ deadline: 1, createdAt: -1 });
  return NextResponse.json(tasks);
}

export async function POST(req) {
  const session = await getAuthSession();

  const data = await req.json();
  await connectDB();

  const task = await Task.create({
    ...data,
    userId: session.user.id,
    status: data.status || 'pending',
    priority: data.priority || 'medium',
  });

  return NextResponse.json(task);
}
