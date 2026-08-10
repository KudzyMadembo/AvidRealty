import { Link } from 'react-router-dom';
import { MapPin, Building2, Clock, FileDown, ArrowRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function PropertyCard({ property, exited = false, pipeline = false }) {
  const details = [
    property.yearBuilt && { label: 'Year Built', value: property.yearBuilt },
    property.units && { label: 'Units', value: property.units },
    property.acquired && { label: 'Date Acquired', value: property.acquired },
    property.sold && { label: 'Date Sold', value: property.sold },
    property.investmentType && { label: 'Investment Type', value: property.investmentType },
    property.targetPeriod && { label: 'Target Period', value: property.targetPeriod },
    property.minInvestment && { label: 'Min. Investment', value: property.minInvestment },
    property.equityRequired && { label: 'Equity Required', value: property.equityRequired },
    property.targetIRR && { label: pipeline ? 'Projected Gross IRR' : 'Target IRR', value: property.targetIRR, highlight: true },
    property.equityMultiple && { label: 'Equity Multiple', value: property.equityMultiple, highlight: true },
    property.irr && { label: 'Realized IRR', value: property.irr, highlight: true },
    property.period && { label: 'Hold Period', value: property.period },
  ].filter(Boolean);

  return (
    <article className="group overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition-shadow hover:shadow-xl">
      {property.image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-cream-100">
          <OptimizedImage
            src={property.image}
            alt={property.name}
            className="transition-transform duration-500 group-hover:scale-105"
            imgClassName="h-full w-full object-cover object-center"
            width={800}
            height={500}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {exited && (
            <span className="absolute left-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-navy-950">
              Exited
            </span>
          )}
          {pipeline && (
            <span className="absolute left-4 top-4 rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-400">
              Pipeline
            </span>
          )}
        </div>
      )}
      <div className="p-5 sm:p-6">
        <h3 className="font-serif text-lg text-navy-900">{property.name}</h3>
        <div className="mt-2 flex flex-wrap gap-3 text-sm text-navy-800/60">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" />{property.location}</span>
          <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5 shrink-0" />{property.type}</span>
        </div>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2">
          {details.map((d) => (
            <div key={d.label} className="flex items-baseline justify-between gap-3 sm:contents">
              <dt className="shrink-0 text-navy-800/50">{d.label}</dt>
              <dd className={`text-right font-medium sm:text-left ${d.highlight ? 'text-gold-500' : ''}`}>{d.value}</dd>
            </div>
          ))}
        </dl>
        {property.highlights?.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-navy-900/5 pt-4 text-sm text-navy-800/65">
            {property.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="text-gold-500">•</span>
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function FeaturedBlogCard({ post }) {
  const year = post.isoDate?.slice(0, 4) ?? post.date?.slice(-4);
  const isPdf = Boolean(post.pdf);
  const teaser = post.teaserParagraphs?.length
    ? post.teaserParagraphs
    : post.excerpt
      ? post.excerpt.split('\n\n').filter(Boolean).slice(0, 2)
      : [];

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-lg transition-shadow hover:shadow-2xl lg:grid-cols-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cream-100 lg:aspect-auto lg:min-h-[420px]">
        <OptimizedImage
          src={post.image}
          alt=""
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          imgClassName="h-full w-full object-cover object-center"
          width={1200}
          height={750}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-navy-950/10 lg:to-navy-950/50" />
        <span className="absolute left-5 top-5 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">
          Latest
        </span>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-gold-500">
          <span>{post.category}</span>
          {year && <span className="text-navy-800/30">·</span>}
          {year && <span className="text-navy-800/45">{year} Outlook</span>}
          {isPdf && (
            <>
              <span className="text-navy-800/30">·</span>
              <span className="inline-flex items-center gap-1 text-gold-600">
                <FileDown className="h-3.5 w-3.5" />
                PDF report
              </span>
            </>
          )}
        </div>
        <h3 className="mt-4 font-serif text-2xl leading-snug text-navy-900 sm:text-3xl">{post.title}</h3>
        {isPdf && teaser.length > 0 ? (
          <div className="mt-4 space-y-3">
            {teaser.map((p) => (
              <p key={p.slice(0, 40)} className="line-clamp-3 text-base leading-relaxed text-navy-800/65">
                {p}
              </p>
            ))}
          </div>
        ) : (
          <p className="mt-4 line-clamp-4 text-base leading-relaxed text-navy-800/65">{post.excerpt}</p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-navy-800/45">
          <span>{post.date}</span>
          {post.readMinutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readMinutes} min read
            </span>
          )}
        </div>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors group-hover:text-gold-600">
          {isPdf ? 'Read more → full report' : 'Read full outlook'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function BlogCard({ post }) {
  const year = post.isoDate?.slice(0, 4) ?? post.date?.slice(-4);
  const isPdf = Boolean(post.pdf);
  const teaser = post.teaserParagraphs?.length
    ? post.teaserParagraphs
    : post.excerpt
      ? post.excerpt.split('\n\n').filter(Boolean).slice(0, 2)
      : [];

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cream-100">
        <OptimizedImage
          src={post.image}
          alt=""
          className="transition-transform duration-500 group-hover:scale-105"
          imgClassName="h-full w-full object-cover object-center"
          width={800}
          height={500}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        {year && (
          <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900 shadow-sm">
            {year}
          </span>
        )}
        {isPdf && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-navy-900/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-400">
            <FileDown className="h-3 w-3" />
            PDF
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-gold-500">{post.category}</div>
        <h3 className="mt-2 font-serif text-lg leading-snug text-navy-900">{post.title}</h3>
        {isPdf && teaser.length > 0 ? (
          <div className="mt-3 flex-1 space-y-2">
            {teaser.map((p) => (
              <p key={p.slice(0, 40)} className="line-clamp-2 text-sm leading-relaxed text-navy-800/60">
                {p}
              </p>
            ))}
          </div>
        ) : (
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-navy-800/60">{post.excerpt}</p>
        )}
        <div className="mt-5 flex items-center justify-between border-t border-navy-900/6 pt-4 text-xs text-navy-800/45">
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-3">
            {post.readMinutes && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {post.readMinutes}m
              </span>
            )}
            <span className="font-medium text-gold-600 opacity-0 transition-opacity group-hover:opacity-100">
              Read more →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TeamCard({ member, onSelect }) {
  const position = member.imagePosition ?? '50% 20%';
  const scale = member.imageScale ?? 1;
  const clickable = Boolean(member.bio && onSelect);

  const photo = (
    <div className={`mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-cream-100 bg-cream-100 shadow-lg sm:h-40 sm:w-40 ${clickable ? 'transition-shadow group-hover:shadow-xl group-hover:ring-2 group-hover:ring-gold-400/40' : ''}`}>
      <OptimizedImage
        src={member.image}
        alt={member.name}
        imgClassName="h-full w-full object-cover bg-cream-50"
        width={320}
        height={320}
        sizes="160px"
        style={{
          objectPosition: position,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: position,
        }}
      />
    </div>
  );

  const content = (
    <>
      {photo}
      <h3 className="mt-4 font-serif text-lg text-navy-900">{member.name}</h3>
      <p className="text-sm text-navy-800/60">{member.title}</p>
      {clickable && (
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gold-500 opacity-0 transition-opacity group-hover:opacity-100">
          View Bio
        </p>
      )}
    </>
  );

  if (!clickable) {
    return <div className="text-center">{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(member.bio)}
      className="group w-full cursor-pointer text-center transition-transform hover:-translate-y-0.5"
    >
      {content}
    </button>
  );
}
