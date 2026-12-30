import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { businessConfig } from '@/config/business';
import { LANGUAGE_OPTIONS } from '@/config/i18n';
import { useCateringStore } from '@/stores/useCateringStore';
import { usePreferencesStore } from '@/stores/usePreferencesStore';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { cn } from '@/utils/cn';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);
  const totalCount = useCateringStore((s) => s.getTotalItemCount());
  const guestCount = useCateringStore((s) => s.guestCount);
  const theme = usePreferencesStore((s) => s.theme);
  const toggleTheme = usePreferencesStore((s) => s.toggleTheme);
  const { t, language, setLanguage } = useTranslation();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/menu', label: t.nav.menu },
    { to: '/packages', label: t.nav.packages },
    { to: '/builder', label: t.nav.builder },
    { to: '/services', label: t.nav.services },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-gold/20 bg-charcoal-deep/92 shadow-lg backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal-deep/90 via-charcoal-deep/55 to-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ShinyLogo3D size="sm" />
          <div className="flex flex-col">
            <span className="font-display text-base font-semibold leading-none tracking-wide text-ivory sm:text-lg xl:text-xl">
              {businessConfig.brandName}
            </span>
            <span className="mt-1 font-ornament text-[11px] uppercase tracking-[0.2em] text-gold">
              {t.brandSubtitle}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-2.5 py-2 text-xs font-medium tracking-wide transition-colors xl:px-3.5',
                  isActive
                    ? 'bg-maroon/65 text-gold-light ring-1 ring-gold/35'
                    : 'text-ivory-muted hover:bg-ivory/5 hover:text-gold-light'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-label="Switch reading language"
              aria-expanded={langMenuOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-charcoal-deep/80 px-2.5 py-2 text-[11px] font-semibold text-gold-light transition hover:border-gold sm:px-3"
            >
              <Globe className="h-3.5 w-3.5 text-gold" />
              <span>{currentLang.shortLabel}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLangMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="royal-surface absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl p-1.5 shadow-xl"
                    role="menu"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition',
                          language === opt.code
                            ? 'bg-gold font-semibold text-charcoal'
                            : 'text-ivory hover:bg-maroon/35'
                        )}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[10px] opacity-75">{opt.shortLabel}</span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
            title={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-charcoal-deep/80 text-gold transition hover:border-gold hover:bg-maroon/40"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Menu Cart Button */}
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={`Open catering cart with ${totalCount} items for ${guestCount} guests`}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-charcoal-deep/80 px-3 py-2 text-xs font-medium text-ivory transition hover:border-gold hover:bg-maroon/40"
          >
            <ShoppingBag className="h-4 w-4 text-gold" />
            <span className="hidden xl:inline">{t.nav.cart}</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-charcoal">
              {totalCount}
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-charcoal-deep/80 text-gold transition hover:border-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-b border-gold/25 bg-charcoal-deep/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-maroon/65 text-gold-light ring-1 ring-gold/30'
                        : 'text-ivory-muted hover:bg-ivory/5 hover:text-ivory'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {/* Language pills inside mobile menu */}
              <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-gold/15 pt-3">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                      language === opt.code
                        ? 'border-gold bg-gold font-semibold text-charcoal'
                        : 'border-gold/25 text-ivory-muted'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gold/15 pt-3">
                <Link
                  to="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="btn-royal-outline py-2.5 text-xs"
                >
                  {t.nav.viewCart} ({totalCount})
                </Link>
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="btn-royal-gold py-2.5 text-xs"
                >
                  {t.nav.enquire}
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
