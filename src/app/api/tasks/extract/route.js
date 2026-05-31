import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth-bypass';
import connectDB from '@/lib/mongodb';
import Email from '@/models/Email';
import { processEmailsWithAI } from '@/utils/extractTasks';

export async function POST() {
  const session = await getAuthSession();

  await connectDB();
  
  // Find unprocessed emails for this user
  const unprocessedEmails = await Email.find({ 
    userId: session.user.id, 
    processed: false 
  }).limit(5); // Limit to 5 per trigger for MVP stability

  if (unprocessedEmails.length === 0) {
    return NextResponse.json({ message: 'No emails to process' });
  }

  try {
    const results = await processEmailsWithAI(session.user.id, unprocessedEmails);
    return NextResponse.json({ message: 'AI processing complete', results });
  } catch (error) {
    console.error('AI extraction error:', error);
    return NextResponse.json({ error: 'AI processing failed' }, { status: 500 });
  }
}
