import { Mukta_Vaani } from 'next/font/google';
import './globals.css';
import './v2.css';
import './envelope.css';

const font = Mukta_Vaani({ subsets: ['gujarati', 'latin'], weight: ['400', '500', '700'], display: 'swap' });

export const metadata = {
  title: 'સગાઈ રસમ | ચિ. ઋત્વી સંગ ચિ. ચિંતન',
  description: 'તારીખ: ૧૭ જાન્યુઆરી ૨૦૨૭, રવિવાર',
  // The page has family names and phone numbers, so keep it out of search engines.
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#4a1029', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="gu">
      <body className={font.className}>{children}</body>
    </html>
  );
}
