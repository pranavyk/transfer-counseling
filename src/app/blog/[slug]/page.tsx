import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getAllPosts, getPost, formatDate } from "@/lib/posts";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Not found | P2Transfers" };

  return {
    title: `${post.title} | P2Transfers`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default function BlogPost({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const others = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <Nav />
      <main className="pt-28 pb-20 px-6 bg-[#faf7f0] min-h-screen">
        <article className="max-w-2xl mx-auto">

          <Link
            href="/blog"
            className="text-sm text-[#b0927a] hover:text-[#c4714a] transition-colors inline-block mb-8"
          >
            ← All posts
          </Link>

          <header className="mb-10 pb-8 border-b border-[#2a1408]/10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs mb-5">
              <time className="text-[#b0927a]">{formatDate(post.date)}</time>
              <span className="text-[#b0927a]">·</span>
              <span className="text-[#b0927a]">{post.readingTime} min read</span>
              {post.draft && (
                <>
                  <span className="text-[#b0927a]">·</span>
                  <span className="text-[#c4714a] font-medium uppercase tracking-widest">
                    Draft
                  </span>
                </>
              )}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#2a1408] leading-[1.05] tracking-tight mb-5">
              {post.title}
            </h1>
            <p className="text-[#8a6050] text-lg leading-relaxed">{post.excerpt}</p>
          </header>

          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          <div className="mt-14 pt-8 border-t border-[#2a1408]/10">
            <NewsletterSignup source={`post-${post.slug}`} />
          </div>

          {others.length > 0 && (
            <div className="mt-14">
              <h2 className="font-serif text-2xl font-semibold text-[#2a1408] mb-6">Keep reading</h2>
              <div className="divide-y divide-[#2a1408]/10 border-t border-[#2a1408]/10">
                {others.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="group block py-5">
                    <h3 className="font-serif text-lg font-semibold text-[#2a1408] leading-snug mb-1 group-hover:text-[#c4714a] transition-colors">
                      {p.title}
                    </h3>
                    <time className="text-xs text-[#b0927a]">{formatDate(p.date)}</time>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </article>
      </main>
      <Footer />
    </>
  );
}
