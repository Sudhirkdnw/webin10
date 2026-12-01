import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { PlatformSettingsProvider } from '@/lib/platform-settings-context';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'Webin10 | Super Admin Control Panel',
  description: 'Enterprise Central Management System for Webin10 Business OS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${plusJakartaSans.className}`} suppressHydrationWarning>
      <body className={`${plusJakartaSans.className} font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased min-h-screen transition-colors duration-200`}>
        <AuthProvider>
          <PlatformSettingsProvider>
            {children}
          </PlatformSettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
