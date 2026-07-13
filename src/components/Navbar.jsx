import { useState } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#welcome', label: 'Welcome', active: true },
    { href: '#details', label: 'Our Story' },
    { href: '#timeline', label: 'The Day' },
    { href: '#rsvp', label: 'RSVP' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">
        <span className="font-display-names text-headline-lg text-primary dark:text-primary-fixed-dim">
          Evelyn &amp; Julian
        </span>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-nav-item text-nav-item transition-colors duration-300 relative ${
                link.active
                  ? "text-primary dark:text-primary-fixed-dim after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full"
                  : 'text-on-secondary-fixed-variant hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            className="border border-primary px-6 py-2 text-primary font-label-caps text-label-caps hover:bg-primary/5 transition-colors"
            href="#rsvp"
          >
            Kindly Reply
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-md border-t border-outline-variant/30 px-gutter py-6 space-y-4 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-nav-item text-nav-item text-on-secondary-fixed-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setMobileOpen(false)}
            className="block text-center border border-primary px-6 py-2 text-primary font-label-caps text-label-caps hover:bg-primary/5 transition-colors mt-4"
          >
            Kindly Reply
          </a>
        </div>
      )}
    </nav>
  );
}
