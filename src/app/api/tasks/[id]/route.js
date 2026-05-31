import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth-bypass';
import connectDB from '@/lib/mongodb';
import Task from '@/models/Task';

export async function PATCH(req, { params }) {
  const { id } = params;
  const session = await getAuthSession();

  const data = await req.json();
  await connectDB();

  const task = await Task.findOneAndUpdate(
    { _id: id, userId: session.user.id },
    { $set: data },
    { new: true }
  );

  if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

  return NextResponse.json(task);
}
