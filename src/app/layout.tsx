import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bryan C. Hohs",
    template: "Bryan C. Hohs - %s",
  },
  description: "Bryan C. Hohs is CEO of his own business and a software developer specializing in creating innovative web applications.",
  keywords: "Bryan C. Hohs, software developer, web applications, CEO, technology, innovation, programming, coding, software engineering, web development, business owner, tech entrepreneur, digital solutions, software solutions, technology consulting, software design, application development, software architecture, technology leadership, software project management",
  authors: [{ name: "Bryan C. Hohs", url: "https://www.hohs.us" }],
  creator: "Bryan C. Hohs",
  publisher: "Bryan C. Hohs",
  applicationName: "Bryan C. Hohs",
  icons: {
    apple: [
      { url: '/images/apple-touch-icon-57x57.png', sizes: '57x57' },
      { url: '/images/apple-touch-icon-114x114.png', sizes: '114x114' },
      { url: '/images/apple-touch-icon-72x72.png', sizes: '72x72' },
      { url: '/images/apple-touch-icon-144x144.png', sizes: '144x144' },
      { url: '/images/apple-touch-icon-60x60.png', sizes: '60x60' },
      { url: '/images/apple-touch-icon-120x120.png', sizes: '120x120' },
      { url: '/images/apple-touch-icon-76x76.png', sizes: '76x76' },
      { url: '/images/apple-touch-icon-152x152.png', sizes: '152x152' },
    ],
    icon: [
      {
        url: '/images/favicon-196x196.png',
        sizes: '196x196',
        type: 'image/png',
      },
      {
        url: '/images/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        url: '/images/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/images/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/images/favicon-128.png',
        sizes: '128x128',
        type: 'image/png',
      },
    ],
  },
  other: {
    'msapplication-TileColor': '#0a0a0a',
    'msapplication-TileImage': '/images/mstile-144x144.png',
    'msapplication-square70x70logo': '/images/mstile-70x70.png',
    'msapplication-square150x150logo': '/images/mstile-150x150.png',
    'msapplication-wide310x150logo': '/images/mstile-310x150.png',
    'msapplication-square310x310logo': '/images/mstile-310x310.png',
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
          <Analytics />
            <SpeedInsights />
      </body>
    </html>
  );
}
