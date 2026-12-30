import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { openWhatsAppChat } from '@/utils/whatsapp';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handleWhatsApp = () => {
    openWhatsAppChat(
      `Hello ${businessConfig.brandName},\nI would like to enquire about Indian catering for an upcoming event.`
    );
  };

  return (
    <footer className="border-t border-gold/20 bg-charcoal-deep text-ivory-muted">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8">
        {/* 4-column layout inspired by satyadenim.github.io: Brand | Contact us | Find us (Mini-Map) | Links */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="space-y-4 lg:col-span-3">
            <Link to="/" className="inline-flex items-center gap-3">
              <ShinyLogo3D size="md" />
              <div>
                <p className="font-display text-lg font-semibold leading-tight text-ivory">
                  {businessConfig.brandName}
                </p>
                <p className="font-ornament text-[11px] uppercase tracking-[0.2em] text-gold">
                  {t.brandSubtitle}
                </p>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-ivory-muted/75">{t.hero.subheadline}</p>
          </div>

          {/* Column 2: Contact us (Phone, Address, Hours, Get Directions) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-gold-light">
              {t.footer.enquiries}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-ivory-muted/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <a
                  href={`tel:${businessConfig.phoneHref}`}
                  className="transition hover:text-gold-light"
                >
                  {businessConfig.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="break-all transition hover:text-gold-light"
                >
                  {businessConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{businessConfig.addressLine}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{businessConfig.operatingHours}</span>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={businessConfig.googleMap.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-outline px-3.5 py-2 text-[11px] font-semibold"
              >
                <Compass className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-[#1B6E43] px-3.5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#228552]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </button>
            </div>
          </div>

          {/* Column 3: Find us — Compact Mini-Map */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-gold-light">Find us</h3>
              <a
                href={businessConfig.googleMap.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-gold hover:underline"
              >
                Open Map
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-gold/25 bg-charcoal-card shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
              <iframe
                title={`${businessConfig.brandName} mini location map`}
                src={businessConfig.googleMap.embedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block h-[200px] w-full border-0 [filter:grayscale(0.18)_contrast(1.04)]"
              />
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-gold-light">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link to="/menu" className="transition hover:text-gold-light">
                  {t.nav.menu}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition hover:text-gold-light">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link to="/builder" className="transition hover:text-gold-light">
                  {t.nav.builder}
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-gold-light">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-gold-light">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-gold-light">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-gold-light">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="transition hover:text-gold-light">
                  {t.nav.enquire}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-divider my-9" />

        <div className="space-y-2 text-center text-[11px] leading-relaxed text-ivory-muted/65">
          <p className="font-medium text-gold-light/90">{t.footer.whatsappNote}</p>
          <p>{businessConfig.dietaryDisclaimer}</p>
          <p>{businessConfig.notice}</p>
          <p className="pt-2 text-ivory-muted/55">
            © {new Date().getFullYear()} {businessConfig.brandName} ({businessConfig.brandShortName}).
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
