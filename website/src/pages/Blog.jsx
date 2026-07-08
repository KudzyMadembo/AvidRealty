import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { BlogCard, FeaturedBlogCard } from '../components/Cards';
import BlogArticleBody, { BlogArticleHero } from '../components/BlogArticleBody';
import { blogPosts, images } from '../data/content';

export default function Blog() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero title="Avid Analytics" subtitle="Economic & Multifamily Outlook" image={images.blog}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          In-depth macro and multifamily market analysis from Craig Berger and the Avid Realty Partners team.
        </p>
      </PageHero>

      <section className="border-b border-navy-900/8 bg-cream-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">Latest Research</p>
              <h2 className="mt-2 font-serif text-2xl text-navy-900 sm:text-3xl">Outlook Reports</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-navy-800/60">
              {blogPosts.length} published reports covering economic trends, interest rates, inflation, and multifamily investing.
            </p>
          </div>
        </div>
      </section>

      {featured && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <FeaturedBlogCard post={featured} />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="border-t border-navy-900/8 bg-white pb-20 pt-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="mb-8 font-serif text-xl text-navy-900">Previous Reports</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}

export function BlogPost({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="py-32 text-center">
        <h1 className="font-serif text-3xl">Article not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-gold-500">← Back to Blog</Link>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <BlogArticleHero post={post} />
      <article className="bg-cream-50/50 py-14 sm:py-20">
        <div className={`mx-auto px-4 sm:px-6 ${post.pdf ? 'max-w-5xl' : 'max-w-3xl'}`}>
          <BlogArticleBody post={post} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-navy-900/8 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="mb-8 font-serif text-2xl text-navy-900">More Outlook Reports</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}
