export { auth as middleware } from '@/auth';

export const config = {
  matcher: [
    // No auto-redirect protection — all pages are viewable
    // Auth is checked per-action (copy, download, export) in components
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
