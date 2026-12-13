import { assetPath, couple } from './wedding';
import './globals.css';
import './invitation-entrance.css';

export const metadata = {
  title: `${couple} | Nikah Invitation`,
  description: 'Join Aqsa Mahreen and Mohammed Faizan Ahmed for their Nikah and wedding celebrations, 20–23 December 2026 in Gajwel and Hyderabad.',
  openGraph: {
    title: `${couple} | Nikah Invitation`,
    description: 'With the blessings of Allah, join us for our Nikah on 21 December 2026 at Shobha Gardens, Gajwel.',
    type: 'website',
  },
  icons: { icon: `${assetPath}/monogram.svg` },
};

export const viewport = { themeColor: '#f5c5ac' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
