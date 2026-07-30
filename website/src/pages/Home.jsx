import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides, stats, advantages, testimonials } from '../data/content';
import Button from '../components/Button';
import StatsBar from '../components/StatsBar';
import Newsletter from '../components/Newsletter';
import PlatformSection from '../components/PlatformSection';
import OptimizedImage from '../components/OptimizedImage';
import { BarChart3, Shield, Target, MapPin, TrendingUp, Briefcase, Quote } from 'lucide-react';

const icons = { chart: BarChart3, shield: Shield, target: Target, map: MapPin, trending: TrendingUp, briefcase: Briefcase };

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = heroSlides[slide];

  return (
    <>
      <section className="relative flex min-h-[70svh] max-h-[820px] items-center overflow-hidden bg-navy-950 sm:min-h-[75svh]">
        {heroSlides.map((s, i) => (
          <OptimizedImage
            key={s.title}
            src={s.image}
            alt=""
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            imgClassName="h-full w-full object-cover object-center"
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            width={1920}
            height={1080}
            sizes="100vw"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/65 to-navy-950/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pb-14">
          <h1 className="max-w-3xl font-serif text-3xl leading-tight text-white sm:text-5xl lg:text-6xl">
            {current.title}
          </h1>
          {current.subtitle ? (
            <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">{current.subtitle}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Button to={current.link}>{current.cta}</Button>
            <Button to="/invest" variant="secondary">Invest with Us</Button>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-8 sm:left-auto sm:right-8 sm:translate-x-0">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
            className="rounded-full bg-white/10 p-2.5 text-white backdrop-blur hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {heroSlides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-2 rounded-full transition-all ${i === slide ? 'w-6 bg-gold-400' : 'w-2 bg-white/40'}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setSlide((s) => (s + 1) % heroSlides.length)}
            className="rounded-full bg-white/10 p-2.5 text-white backdrop-blur hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <StatsBar stats={stats} />

      <PlatformSection />

      <section className="bg-cream-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-navy-900 sm:text-4xl">Why Investors Win with Avid Realty Partners</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {advantages.map((adv) => {
              const Icon = icons[adv.icon];
              return (
                <div key={adv.title} className="rounded-2xl border border-navy-900/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">{adv.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-navy-800/65">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-serif text-3xl text-navy-900 sm:text-4xl">Testimonials</h2>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="rounded-2xl border border-navy-900/5 bg-white p-6 shadow-sm sm:p-8">
                <Quote className="h-8 w-8 text-gold-400/50" />
                <p className="mt-4 text-sm leading-relaxed text-navy-800/70">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 border-t border-navy-900/5 pt-4">
                  <div className="font-semibold text-navy-900">{t.name}</div>
                  <div className="text-xs text-navy-800/50">{t.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
