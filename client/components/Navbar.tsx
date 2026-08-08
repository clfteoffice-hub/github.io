'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/testing', label: 'Testing' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/news', label: 'News & Events' },
  { href: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 shadow-soft backdrop-blur' : 'bg-white/80 backdrop-blur'
      )}
    >
      <nav className="container-x flex h-18 items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
            VT
          </span>
          <span className="text-lg font-extrabold text-brand-800">
            VTILTC
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-brand-700'
                    : 'text-gray-600 hover:text-brand-700'
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admissions"
            className="btn-gold !px-5 !py-2.5 text-sm"
          >
            Apply Now
          </Link>
          <Link
            href="/student-portal"
            className="btn-outline !px-5 !py-2.5 text-sm"
          >
            Student Portal
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg lg:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={cn(
              'h-0.5 w-6 bg-brand-800 transition-all',
              open && 'translate-y-2 rotate-45'
            )}
          />
          <span
            className={cn(
              'h-0.5 w-6 bg-brand-800 transition-all',
              open && 'opacity-0'
            )}
          />
          <span
            className={cn(
              'h-0.5 w-6 bg-brand-800 transition-all',
              open && '-translate-y-2 -rotate-45'
            )}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden',
          open ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'
        )}
      >
        <ul className="container-x py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'block px-3 py-3 text-sm font-medium',
                  isActive(link.href) ? 'text-brand-700' : 'text-gray-700'
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-4">
            <Link href="/admissions" className="btn-gold w-full">
              Apply Now
            </Link>
            <Link href="/student-portal" className="btn-outline w-full">
              Student Portal
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
