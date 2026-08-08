import Link from 'next/link';

const quickLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/testing', label: 'Testing Centre' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/news', label: 'News & Events' }
];

const programs = [
  'Artificial Intelligence',
  'Cloud Computing',
  'Cybersecurity',
  'Web Development',
  'Data Analysis',
  'Digital Marketing'
];

const resources = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/partners', label: 'Partners' },
  { href: '/student-portal', label: 'Student Portal' },
  { href: '/contact', label: 'Contact' },
  { href: '/about', label: 'Accreditation' }
];

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-sm font-extrabold text-brand-900">
              VT
            </span>
            <span className="text-lg font-extrabold">VTILTC</span>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Vocational Training Institute of Learning, Testing and Centre for
            Excellence. Empowering skills for a global future.
          </p>
          <p className="mt-3 text-xs italic text-white/50">
            Motto: Build. Learn. Excel.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/70 transition hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
            Programmes
          </h4>
          <ul className="space-y-2 text-sm">
            {programs.map((p) => (
              <li key={p}>
                <Link href="/programmes" className="text-white/70 transition hover:text-gold-400">
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
            Resources
          </h4>
          <ul className="space-y-2 text-sm">
            {resources.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/70 transition hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} VTILTC. All rights reserved. Bamenda, Cameroon.
          </p>
          <p>Government-Authorized Vocational Training Institution</p>
        </div>
      </div>
    </footer>
  );
}
