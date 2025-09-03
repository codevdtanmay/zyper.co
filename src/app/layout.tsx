import type { Metadata } from 'next';
import { Inter, Bebas_Neue } from 'next/font/google'; // 1. Import fonts from next/font
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/components/cart/CartProvider';

// 2. Configure the fonts
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', // Create a CSS variable for the Inter font
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400', // Bebas Neue is a non-variable font, so specify weight
  display: 'swap',
  variable: '--font-bebas-neue', // Create a CSS variable for Bebas Neue
});

export const metadata: Metadata = {
  title: 'ZYPER Lookbook',
  description: 'Unzip Your Style.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 3. Add the font variables to the <html> tag
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} dark`}>
      {/* 4. Remove the manual <head> tag entirely */}
      <body className="font-body antialiased"> {/* font-body will now work via Tailwind config */}
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}