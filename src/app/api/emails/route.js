import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth-bypass';
import connectDB from '@/lib/mongodb';
import Email from '@/models/Email';
import { fetchRecentEmails } from '@/lib/gmail';

export async function GET() {
  const session = await getAuthSession();

  await connectDB();
  const emails = await Email.find({ userId: session.user.id }).sort({ receivedAt: -1 });
  return NextResponse.json(emails);
}

export async function POST() {
  const session = await getAuthSession();

  await connectDB();
  try {
    const freshEmails = await fetchRecentEmails(session.accessToken);
    
    const savedEmails = [];
    for (const email of freshEmails) {
      const existing = await Email.findOne({ gmailMessageId: email.gmailMessageId });
      if (!existing) {
        const newEmail = await Email.create({
          ...email,
          userId: session.user.id,
        });
        savedEmails.push(newEmail);
      }
    }

    return NextResponse.json({ message: 'Sync complete', syncedCount: savedEmails.length });
  } catch (error) {
    console.error('Email sync error:', error);
    return NextResponse.json({ error: 'Failed to sync emails' }, { status: 500 });
  }
}
