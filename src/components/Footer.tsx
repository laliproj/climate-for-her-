import { Link } from 'react-router-dom';
import { NAV_ITEMS, PROGRAMS, SITE_META } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#14221B] text-[#F9F7F2]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="font-editorial text-3xl font-semibold tracking-tight">
              {SITE_META.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F9F7F2]/75">
              {SITE_META.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs uppercase tracking-[0.15em] text-[#A3B5AA]">
              {SITE_META.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F9F7F2]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A3B5AA]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F7F2]/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="transition-colors hover:text-[#F9F7F2]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A3B5AA]">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F7F2]/80">
              {PROGRAMS.map((prog) => (
                <li key={prog.id}>
                  <Link
                    to={`/our-work#${prog.slug}`}
                    className="transition-colors hover:text-[#F9F7F2]"
                  >
                    {prog.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A3B5AA]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F7F2]/80">
              <li>{SITE_META.contact.email}</li>
              <li>{SITE_META.contact.phone}</li>
              <li>{SITE_META.contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#244A37] pt-8 text-xs text-[#A3B5AA] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Climate For Her. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-[#F9F7F2]">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#F9F7F2]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
