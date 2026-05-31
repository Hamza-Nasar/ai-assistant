import { google } from 'googleapis';

export const getGmailClient = (accessToken) => {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.gmail({ version: 'v1', auth });
};

export const fetchRecentEmails = async (accessToken, maxResults = 10) => {
  const gmail = getGmailClient(accessToken);
  const response = await gmail.users.messages.list({
    userId: 'me',
    maxResults,
    q: 'is:unread', // Fetch only unread emails by default for MVP speed
  });

  const messages = response.data.messages || [];
  const detailedEmails = await Promise.all(
    messages.map(async (msg) => {
      const email = await gmail.users.messages.get({
        userId: 'me',
        id: msg.id,
      });

      const headers = email.data.payload.headers;
      const subject = headers.find((h) => h.name === 'Subject')?.value || 'No Subject';
      const from = headers.find((h) => h.name === 'From')?.value || 'Unknown';
      const snippet = email.data.snippet || '';
      
      // Basic body extraction
      let body = '';
      if (email.data.payload.parts) {
        const part = email.data.payload.parts.find(p => p.mimeType === 'text/plain');
        if (part && part.body.data) {
          body = Buffer.from(part.body.data, 'base64').toString();
        }
      } else if (email.data.payload.body.data) {
        body = Buffer.from(email.data.payload.body.data, 'base64').toString();
      }

      return {
        gmailMessageId: email.data.id,
        threadId: email.data.threadId,
        subject,
        from,
        snippet,
        body: body || snippet,
        receivedAt: new Date(parseInt(email.data.internalDate)),
      };
    })
  );

  return detailedEmails;
};
