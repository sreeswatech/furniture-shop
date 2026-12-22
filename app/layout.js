import { shop } from '@/lib/data';
import ShopProvider from '@/components/ShopProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  title: {
    default: `${shop.name} ${shop.tagline} — Modern Home & Kitchen`,
    template: `%s | ${shop.name} ${shop.tagline}`,
  },
  description:
    'Discover stylish pieces for your home & kitchen that blend comfort, function & elegance.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ShopProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
