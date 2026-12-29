import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useTransparent
          ? 'bg-transparent text-[#F9F7F2]'
          : 'bg-[#F9F7F2]/95 text-[#14221B] backdrop-blur-md border-b border-[#E5DFD3]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          to="/"
          className="font-editorial text-2xl font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          Climate For Her
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  useTransparent
                    ? isActive
                      ? 'text-[#F9F7F2] underline underline-offset-8 decoration-[#B85D43]'
                      : 'text-[#F9F7F2]/85 hover:text-[#F9F7F2]'
                    : isActive
                      ? 'text-[#1B3B2B] underline underline-offset-8 decoration-[#B85D43]'
                      : 'text-[#14221B]/75 hover:text-[#1B3B2B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary CTA removed per user request; Join the Movement lives in hero & Get Involved */}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center p-2 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-[#E5DFD3] bg-[#F9F7F2] text-[#14221B] lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col space-y-1 px-6 py-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `py-2.5 text-base font-medium ${
                      isActive ? 'text-[#B85D43]' : 'text-[#14221B]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
