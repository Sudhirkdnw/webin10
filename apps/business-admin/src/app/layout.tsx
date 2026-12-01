import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'https://webin10.in').replace(
      /\/+$/,
      '',
    ),
  ),
  title: {
    default: 'Webin10 Business OS — Smart Operating System for Indian Businesses',
    template: '%s | Webin10 Business OS',
  },
  description:
    'Manage customers, memberships, GST billing, Udhar Khata, QR attendance, and automated WhatsApp reminders in one unified workspace.',
  applicationName: 'Webin10 Business OS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${plusJakartaSans.variable} ${plusJakartaSans.className}`}>
      <body className={`${plusJakartaSans.className} font-sans bg-slate-50 text-slate-900 min-h-screen antialiased selection:bg-indigo-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
