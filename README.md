# AI Executive Assistant Dashboard (MVP)

A powerful, production-ready AI assistant that integrates with Gmail and Google Calendar to extract tasks and summarize your day.

## Features

- **Google OAuth Login**: Secure sign-in with Google.
- **Gmail Integration**: Read-only access to fetch recent emails.
- **Google Calendar Integration**: Read-only access to view upcoming meetings.
- **AI Task Extraction**: Uses OpenAI GPT-3.5 to summarize emails and identify actionable tasks.
- **Intelligent Dashboard**: A premium, responsive UI to manage your productivity.
- **Real-time Sync**: Manually trigger a fresh sync of your data with AI processing.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Database**: MongoDB with Mongoose
- **Auth**: NextAuth.js (Google Provider)
- **AI**: OpenAI API
- **UI**: Tailwind CSS & Lucide React
- **Integration**: Google APIs (Gmail & Calendar)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a local MongoDB instance.
- [Google Cloud Project](https://console.cloud.google.com/) with:
  - Gmail API enabled
  - Google Calendar API enabled
  - External OAuth consent screen configured
  - OAuth 2.0 Client ID and Secret
- [OpenAI API Key](https://platform.openai.com/)

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd ai-assistant
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file by copying `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in the required values:
   - `MONGODB_URI`: Your MongoDB connection string.
   - `NEXTAUTH_SECRET`: A secure random string (can be generated with `openssl rand -base64 32`).
   - `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID.
   - `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret.
   - `OPENAI_API_KEY`: Your OpenAI API Key.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

The project is optimized for Vercel:
1. Push your code to GitHub.
2. Link your repository to Vercel.
3. Add the environment variables in the Vercel Dashboard.
4. Deploy!

## License

MIT
