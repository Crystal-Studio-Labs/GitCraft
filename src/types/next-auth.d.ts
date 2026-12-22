import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id?: string;
      login?: string;
      avatarUrl?: string;
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    login?: string;
    avatarUrl?: string;
    accessToken?: string;
  }
}
