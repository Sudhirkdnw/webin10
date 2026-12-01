import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'http://localhost:3002').replace(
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
    <html lang="en-IN" className={jakarta.variable}>
      <body className={`${jakarta.className} bg-slate-50 text-slate-900 min-h-screen antialiased selection:bg-indigo-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
