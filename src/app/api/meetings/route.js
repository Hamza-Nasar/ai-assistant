import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth-bypass';
import connectDB from '@/lib/mongodb';
import Meeting from '@/models/Meeting';
import { fetchUpcomingMeetings } from '@/lib/calendar';

export async function GET() {
  const session = await getAuthSession();

  await connectDB();
  const meetings = await Meeting.find({ userId: session.user.id }).sort({ startTime: 1 });
  return NextResponse.json(meetings);
}

export async function POST() {
  const session = await getAuthSession();

  await connectDB();
  try {
    const freshMeetings = await fetchUpcomingMeetings(session.accessToken);
    
    const savedMeetings = [];
    for (const meeting of freshMeetings) {
      const existing = await Meeting.findOne({ calendarEventId: meeting.calendarEventId });
      if (!existing) {
        const newMeeting = await Meeting.create({
          ...meeting,
          userId: session.user.id,
        });
        savedMeetings.push(newMeeting);
      }
    }

    return NextResponse.json({ message: 'Sync complete', syncedCount: savedMeetings.length });
  } catch (error) {
    console.error('Meeting sync error:', error);
    return NextResponse.json({ error: 'Failed to sync meetings' }, { status: 500 });
  }
}
