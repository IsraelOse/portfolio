import type { Metadata, Viewport } from 'next';
import '@fontsource/poppins/latin-300.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import './globals.css';
import { site } from '@/content/site';
import { TopBar } from '@/components/TopBar';
import { Nav } from '@/components/Nav';
import { ProfileCard } from '@/components/ProfileCard';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Data Analytics`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_CA', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#f2f2f2', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="shell">
          <TopBar />
          <div className="layout">
            <ProfileCard />
            <div className="card panel">
              <Nav />
              <main id="main" tabIndex={-1}>{children}</main>
            </div>
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
