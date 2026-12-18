import React from 'react';
import '@/styles/globals.css';
import type { Metadata } from 'next';
import { SiteNavbar } from '@/components/layout/SiteNavbar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { PlasmaAmbientBackdrop } from '@/components/layout/PlasmaAmbientBackdrop';
import { SessionProvider } from '@/components/auth/SessionProvider';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

export const metadata: Metadata = {
  title: 'GitCraft — GitHub Profile & README Studio',
  description: 'Design, customize, and export luminous Apple Liquid Glass GitHub profile READMEs, live SVG stats cards, repo skins, and AI-generated bios.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-mode="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="flex flex-col min-h-screen antialiased"
        style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      >
        <ThemeProvider>
          <SessionProvider>
            <PlasmaAmbientBackdrop />
            <div className="relative z-10 flex flex-col min-h-screen">
              <SiteNavbar />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
