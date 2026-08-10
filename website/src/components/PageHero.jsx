import OptimizedImage from './OptimizedImage';

export default function PageHero({ title, subtitle, image, overlay = true, children }) {
  return (
    <section className="relative flex min-h-[42svh] items-end overflow-hidden bg-navy-950 sm:min-h-[48vh]">
      {image && (
        <OptimizedImage
          src={image}
          alt=""
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          width={1600}
          height={900}
          sizes="100vw"
        />
      )}
      {overlay && <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-900/30" />}
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24">
        {subtitle && (
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-gold-400 sm:text-base">{subtitle}</p>
        )}
        <h1 className="font-serif text-3xl text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
