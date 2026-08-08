import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'VTILTC - Vocational Training Institute of Learning, Testing and Centre for Excellence',
    template: '%s | VTILTC'
  },
  description:
    'Government-authorized vocational training, professional certification and computer-based testing centre in Bamenda, Cameroon.',
  keywords: [
    'VTILTC',
    'vocational training',
    'professional certification',
    'testing centre',
    'Bamenda',
    'Cameroon',
    'digital skills'
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
