import { google } from 'googleapis';

export const getCalendarClient = (accessToken) => {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.calendar({ version: 'v3', auth });
};

export const fetchUpcomingMeetings = async (accessToken, maxResults = 15) => {
  const calendar = getCalendarClient(accessToken);
  const response = await calendar.events.list({
    calendarId: 'primary',
    timeMin: new Date().toISOString(),
    maxResults,
    singleEvents: true,
    orderBy: 'startTime',
  });

  const events = response.data.items || [];
  return events.map((event) => ({
    calendarEventId: event.id,
    title: event.summary,
    description: event.description || '',
    startTime: event.start.dateTime || event.start.date,
    endTime: event.end.dateTime || event.end.date,
    location: event.location || '',
    attendees: event.attendees?.map((a) => a.email) || [],
  }));
};
