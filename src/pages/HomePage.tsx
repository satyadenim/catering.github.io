import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calculator,
  MessageCircle,
  Pause,
  Play,
  Rotate3d,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { dishes } from '@/data/dishes';
import { cateringPackages } from '@/data/packages';
import { cateringServiceOfferings } from '@/data/services';
import { useCateringStore } from '@/stores/useCateringStore';
import { useReducedMotion, useWebGLSupport } from '@/hooks/useMotionAndWebGL';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { GuestVolumeMeter } from '@/components/ui/GuestVolumeMeter';
import { DishCard } from '@/components/menu/DishCard';
import { DishDetailModal } from '@/components/menu/DishDetailModal';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatUnitPrice } from '@/utils/pricing';
import type { Dish } from '@/types/catering';

gsap.registerPlugin(ScrollTrigger);

const RoyalThaliScene = lazy(() => import('@/components/three/RoyalThaliScene'));

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const [pause3D, setPause3D] = useState(false);
  const [activeDish, setActiveDish] = useState<Dish | null>(null);

  const guestCount = useCateringStore((s) => s.guestCount);
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const addDish = useCateringStore((s) => s.addDish);
  const removeDish = useCateringStore((s) => s.removeDish);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);

  const featuredDishes = dishes.filter((d) => d.featured).slice(0, 6);
  const featuredPackages = cateringPackages.filter((p) => p.featured).slice(0, 3);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleToggleDish = (dish: Dish) => {
    if (aLaCarteItems.some((i) => i.dishId === dish.id)) {
      removeDish(dish.id);
    } else {
      addDish(dish.id, 1);
    }
  };

  const canRender3D = webglSupported && !reducedMotion;

  return (
    <div ref={containerRef} className="-mt-20">
      {/* Cinematic Royal Hero with Interactive 3D Brass Thali */}
      <section className="relative min-h-[100svh] overflow-hidden bg-royal-radial pt-24 pb-16">
        <div className="hero-bg-photo absolute inset-0 opacity-20">
          <SmartImage
            src="./images/hero-feast.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep/90 via-charcoal/80 to-charcoal" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-8">
          <div className="lg:col-span-6">
            <div className="hero-reveal mb-5 flex items-center gap-4">
              <ShinyLogo3D size="md" />
              <p className="font-ornament text-sm font-semibold uppercase tracking-[0.22em] text-gold">
                {t.hero.eyebrow}
              </p>
            </div>
            <h1 className="hero-reveal font-display text-4xl font-semibold leading-[1.06] text-ivory sm:text-5xl lg:text-[3.5rem]">
              {t.hero.headline}
            </h1>
            <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-ivory-muted/85 sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/menu" className="btn-royal-gold">
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/builder" className="btn-royal-outline">
                <Sparkles className="h-4 w-4 text-gold" />
                {t.hero.secondaryCta}
              </Link>
            </div>

            <div className="hero-reveal mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-gold/20 pt-6 text-left">
              <div>
                <p className="font-display text-2xl font-semibold text-gold-light">{dishes.length}</p>
                <p className="mt-1 text-xs text-ivory-muted/70">{t.hero.stat1Label}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-gold-light">6</p>
                <p className="mt-1 text-xs text-ivory-muted/70">{t.hero.stat2Label}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-gold-light">Kg / ₹</p>
                <p className="mt-1 text-xs text-ivory-muted/70">{t.hero.stat3Label}</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-gold/25 bg-charcoal-deep/55 shadow-royal sm:aspect-[5/4]">
              {canRender3D ? (
                <Suspense
                  fallback={
                    <SmartImage
                      src="./images/hero-feast.jpg"
                      alt="Royal Indian banquet presentation"
                      className="h-full w-full opacity-80"
                    />
                  }
                >
                  <RoyalThaliScene paused={pause3D} className="h-full w-full" />
                </Suspense>
              ) : (
                <SmartImage
                  src="./images/hero-feast.jpg"
                  alt="Royal Indian banquet presentation"
                  className="h-full w-full"
                />
              )}

              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                <div className="royal-glass pointer-events-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] text-ivory-muted">
                  <Rotate3d className="h-3.5 w-3.5 text-gold" />
                  <span>{canRender3D ? t.hero.dragHint : t.hero.staticHint}</span>
                </div>
                {canRender3D && (
                  <button
                    type="button"
                    onClick={() => setPause3D((p) => !p)}
                    aria-label={pause3D ? 'Resume 3D thali rotation' : 'Pause 3D thali rotation'}
                    className="royal-glass pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-gold-light hover:border-gold"
                  >
                    {pause3D ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                    {pause3D ? t.hero.rotate : t.hero.pause}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Guest Volume Meter Spotlight */}
      <section className="gsap-reveal border-y border-gold/15 bg-charcoal-soft py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <OrnamentalHeading
            eyebrow={t.meter.eyebrow}
            title={t.meter.title}
            subtitle={t.meter.subtitle}
          />

          <div className="mt-10">
            <GuestVolumeMeter value={guestCount} onChange={setGuestCount} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-ivory-muted/75">
            <span className="inline-flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5 text-gold" />
              {t.meter.sharingHint}
            </span>
            <Link to="/builder" className="font-semibold text-gold underline-offset-4 hover:underline">
              {t.meter.launchBuilder}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Signature Dishes */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <OrnamentalHeading
            align="left"
            eyebrow={t.home.dishesEyebrow}
            title={t.home.dishesTitle}
            subtitle={t.home.dishesSubtitle}
          />
          <Link to="/menu" className="btn-royal-outline shrink-0">
            {t.home.viewAllMenu}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              isSelected={aLaCarteItems.some((i) => i.dishId === dish.id)}
              onAddOrToggle={handleToggleDish}
              onOpenDetail={setActiveDish}
            />
          ))}
        </div>
      </section>

      {/* Featured Catering Packages */}
      <section className="gsap-reveal border-y border-gold/15 bg-maroon-deep/25 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OrnamentalHeading
            eyebrow={t.home.pkgEyebrow}
            title={t.home.pkgTitle}
            subtitle={t.home.pkgSubtitle}
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="royal-surface flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3]">
                  <SmartImage src={pkg.image} alt={pkg.name} className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/45 bg-charcoal/80 px-3 py-1 text-[11px] font-medium text-gold-light backdrop-blur-sm">
                    {pkg.dietaryBadge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-ornament text-sm text-gold">{pkg.tagline}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ivory">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-ivory-muted/75">{pkg.description}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-gold/10 pt-4 text-xs text-ivory-muted/85">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                    <div>
                      <p className="text-[11px] text-ivory-muted/55">
                        {pkg.minGuests}–{pkg.maxGuests.toLocaleString('en-IN')} {t.meter.guestsLabel}
                      </p>
                      <p className="text-sm font-semibold text-gold-light">
                        {formatUnitPrice(pkg.pricePerGuest, 'guest')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        selectPackage(pkg.id);
                        setCartDrawerOpen(true);
                      }}
                      className="btn-royal-gold py-2.5 text-xs"
                    >
                      {t.home.selectPackage}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/packages" className="btn-royal-outline">
              {t.home.comparePackages}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Catering Services Preview */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <OrnamentalHeading
          eyebrow={t.home.servicesEyebrow}
          title={t.home.servicesTitle}
          subtitle={t.home.servicesSubtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cateringServiceOfferings.slice(0, 3).map((srv) => (
            <Link
              key={srv.id}
              to="/services"
              className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-charcoal-card"
            >
              <div className="aspect-[4/3]">
                <SmartImage
                  src={srv.image}
                  alt={srv.title}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              </div>
              <div className="photo-overlay-keep-light absolute inset-x-0 bottom-0 p-6">
                <p className="font-ornament text-xs uppercase tracking-[0.2em] text-gold">
                  {srv.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                  {srv.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ivory-muted/80">
                  {srv.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4-Step Enquiry Journey */}
      <section className="gsap-reveal ivory-panel mx-4 mb-20 overflow-hidden rounded-[2.5rem] px-6 py-16 sm:mx-6 sm:px-10 lg:mx-auto lg:max-w-7xl lg:px-14">
        <OrnamentalHeading
          light
          eyebrow={t.home.howEyebrow}
          title={t.home.howTitle}
          subtitle={t.home.howSubtitle}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: UtensilsCrossed,
              step: '01',
              title: 'Select Feast',
              desc: 'Pick a ready package or hand-select dishes across 9 Indian categories.',
            },
            {
              icon: Calculator,
              step: '02',
              title: 'Dial Guest Count',
              desc: 'Volume meter se sabhi dishes ki Kg / Litre quantity automatically calculate karein.',
            },
            {
              icon: Sparkles,
              step: '03',
              title: 'Customize Details',
              desc: 'Jain requests, spice notes, live chaat/tandoor counters aur service style add karein.',
            },
            {
              icon: MessageCircle,
              step: '04',
              title: 'Send on WhatsApp',
              desc: 'Formatted English summary review karein aur WhatsApp mein Send dabayein.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-maroon/15 bg-white/75 p-6 shadow-ivory"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon text-gold-light">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-semibold text-maroon/30">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/builder" className="btn-royal-maroon">
            {t.home.startBuilder}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <DishDetailModal dish={activeDish} onClose={() => setActiveDish(null)} />
    </div>
  );
};
