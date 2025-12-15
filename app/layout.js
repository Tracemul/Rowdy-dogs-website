import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="flex justify-between items-center p-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="h-10" alt="Rowdy Dogs logo"/>
            <span className="font-semibold">Rowdy Dogs</span>
          </div>
          <nav className="flex gap-6">
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/studio">Studio</Link>
            <Link href="/contact" className="font-semibold">Book a Meeting</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}