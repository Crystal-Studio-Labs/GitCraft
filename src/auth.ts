import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      authorization: {
        params: {
          scope: 'read:user public_repo',
        },
      },
    }),
  ],
  callbacks: {
    authorized({ auth }) {
      // All pages are viewable — no auto-redirect
      // Auth checks happen per-action (copy, download, export) in components
      return true;
    },
    jwt({ token, account, profile }) {
      if (account && profile) {
        token.id = profile.id?.toString();
        token.login = (profile as any).login;
        token.avatarUrl = (profile as any).avatar_url;
        if (account.access_token) {
          token.accessToken = account.access_token;
        }
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.login = token.login as string;
        session.user.avatarUrl = token.avatarUrl as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/sign-in',
  },
});
