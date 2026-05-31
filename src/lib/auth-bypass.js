import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// Hardcoded user ID for bypass/development mode
export const MOCK_USER_ID = '65f0a1b2c3d4e5f6a7b8c9d0';
export const MOCK_USER_NAME = 'Guest User';
export const MOCK_USER_EMAIL = 'guest@example.com';

export async function getAuthSession() {
  const session = await getServerSession(authOptions);
  
  if (session) {
    return session;
  }

  // Bypass mode: Return a mock session if no real session exists
  return {
    user: {
      id: MOCK_USER_ID,
      name: MOCK_USER_NAME,
      email: MOCK_USER_EMAIL,
    },
    accessToken: 'mock-access-token', // Bypassed sync won't work with real Google APIs
    isMock: true,
  };
}
