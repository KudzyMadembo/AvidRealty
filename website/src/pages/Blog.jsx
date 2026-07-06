import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { BlogCard } from '../components/Cards';
import BlogArticleBody from '../components/BlogArticleBody';
import { blogPosts, images } from '../data/content';

export default function Blog() {
  return (
    <>
      <PageHero title="Blog" subtitle="Insights & Analysis" image={images.blog} />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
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
  return (
    <>
      <PageHero title={post.title} subtitle={post.category} image={post.image} />
      <article className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-sm text-navy-800/50">{post.date} · {post.author}</div>
          <BlogArticleBody post={post} />
          <Link to="/blog" className="mt-10 inline-block text-sm font-medium text-gold-500 hover:text-gold-600">
            ← Back to Blog
          </Link>
        </div>
      </article>
      <Newsletter />
    </>
  );
}
