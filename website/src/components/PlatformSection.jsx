import Button from './Button';
import { platformSection } from '../data/content';

export default function PlatformSection() {
  const { title, lead, stats, gallery, blocks } = platformSection;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream-50 via-white to-cream-100 py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-navy-900/5 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">Our Platform</p>
          <h2 className="mt-3 font-serif text-3xl text-navy-900 sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-800/75 sm:text-xl sm:leading-relaxed">{lead}</p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-navy-900/8 bg-white px-6 py-8 text-center shadow-sm"
            >
              <div className="font-serif text-3xl text-gold-500 sm:text-4xl">{stat.value}</div>
              <div className="mt-2 text-sm font-medium uppercase tracking-wider text-navy-800/55">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Image gallery */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gallery.map((img, i) => (
            <div
              key={img.alt}
              className={`relative overflow-hidden rounded-2xl shadow-lg ${
                i === 0 ? 'col-span-2 row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[280px]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
            </div>
          ))}
        </div>

        {/* Content blocks */}
        <div className="mt-20 space-y-20 lg:space-y-28">
          {blocks.map((block) => (
            <div
              key={block.title}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                block.reverse ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="relative">
                <div className="overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={block.image}
                    alt={block.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 rounded-2xl border-4 border-white bg-gold-400/20 sm:block" aria-hidden />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">{block.kicker}</p>
                <h3 className="mt-3 font-serif text-2xl text-navy-900 sm:text-3xl">{block.title}</h3>
                <p className="mt-5 text-base leading-relaxed text-navy-800/75 sm:text-lg sm:leading-relaxed">
                  {block.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <Button to="/why-avid">Learn More</Button>
          <Button to="/invest" variant="outline">Invest with Us</Button>
        </div>
      </div>
    </section>
  );
}
