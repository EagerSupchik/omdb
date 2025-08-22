import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'OMDB Searcher',
  description: 'Search films'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <header className="header">
            <Link href="/" className="brand">🎬 OMDb Finder</Link>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
