import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <ShinyLogo3D size="md" />
              <div>
                <p className="font-display text-xl font-semibold text-ivory">
                  {businessConfig.brandName}
                </p>
                <p className="font-ornament text-xs uppercase tracking-[0.2em] text-gold">
                  {t.brandSubtitle}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ivory-muted/75">{t.hero.subheadline}</p>
          </div>

          {/* Showroom */}
          <div>
            <h3 className="font-display text-base font-semibold text-gold-light">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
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
            </ul>
          </div>

          {/* Planning */}
          <div>
            <h3 className="font-display text-base font-semibold text-gold-light">
              {t.footer.planning}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/cart" className="transition hover:text-gold-light">
                  {t.nav.cart}
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="transition hover:text-gold-light">
                  {t.enquiry.title}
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
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-gold-light">
              {t.footer.enquiries}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory-muted/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{businessConfig.displayPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all">{businessConfig.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{businessConfig.serviceArea}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon/40 px-4 py-2 text-xs font-semibold text-gold-light transition hover:border-gold hover:bg-maroon"
            >
              <MessageCircle className="h-4 w-4" />
              {t.footer.whatsappBtn}
            </button>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="space-y-2 text-center text-xs leading-relaxed text-ivory-muted/60">
          <p className="font-medium text-gold-light/90">{t.footer.whatsappNote}</p>
          <p>{businessConfig.dietaryDisclaimer}</p>
          <p>{businessConfig.notice}</p>
          <p className="pt-2 text-ivory-muted/50">
            © {new Date().getFullYear()} {businessConfig.brandName} ({businessConfig.brandShortName}).
          </p>
        </div>
      </div>
    </footer>
  );
};
