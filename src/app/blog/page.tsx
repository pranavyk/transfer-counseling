import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "The Transfer Letter | P2Transfers",
  description:
    "Free, practical UC transfer guidance: deadlines, coursework strategy, and what actually moves the needle. Written by a transfer student who got into Berkeley, UCSD and UIUC.",
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const [latest, ...rest] = posts;

  return (
    <>
      <Nav />
      <main className="pt-28 pb-20 px-6 bg-[#faf7f0] min-h-screen">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-14 border-b border-[#2a1408]/10 pb-10">
            <p className="text-xs text-[#b0927a] tracking-widest uppercase mb-4">
              Free resources · Updated every other week
            </p>
            <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-semibold text-[#2a1408] leading-[0.95] tracking-tight mb-6">
              The Transfer<br />
              <span className="italic text-[#c4714a]">Letter.</span>
            </h1>
            <p className="text-[#8a6050] text-lg leading-relaxed max-w-2xl">
              Everything I wish someone had told me when I was sitting in a community college
              counseling office with a 2.7 high school GPA. Deadlines, coursework strategy, and the
              things that quietly decide transfer outcomes. All of it free.
            </p>
          </div>

          {posts.length === 0 ? (
            <p className="text-[#8a6050] mb-14">First issue is coming soon.</p>
          ) : (
            <>
              {/* Featured */}
              <Link href={`/blog/${latest.slug}`} className="group block mb-12">
                <article className="rounded-2xl bg-[#2a1408] p-8 md:p-12">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs mb-5">
                    <span className="text-[#7a9e7e] font-medium uppercase tracking-widest">
                      Latest
                    </span>
                    <span className="text-[#8a6050]">·</span>
                    <time className="text-[#c9b8a8]">{formatDate(latest.date)}</time>
                    <span className="text-[#8a6050]">·</span>
                    <span className="text-[#c9b8a8]">{latest.readingTime} min read</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#f0e8d8] leading-tight mb-4 group-hover:text-[#7ab4d4] transition-colors">
                    {latest.title}
                  </h2>
                  <p className="text-[#c9b8a8] leading-relaxed max-w-2xl mb-6">{latest.excerpt}</p>
                  <span className="text-[#7ab4d4] text-sm font-semibold">Read it →</span>
                </article>
              </Link>

              {/* Rest */}
              {rest.length > 0 && (
                <div className="divide-y divide-[#2a1408]/10 border-t border-[#2a1408]/10 mb-16">
                  {rest.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group block py-8">
                      <article className="grid md:grid-cols-12 gap-4 md:gap-6 items-start">
                        <div className="md:col-span-3">
                          <time className="text-sm text-[#b0927a]">{formatDate(post.date)}</time>
                          <p className="text-xs text-[#b0927a] mt-1">{post.readingTime} min read</p>
                        </div>
                        <div className="md:col-span-9">
                          <h2 className="font-serif text-2xl font-semibold text-[#2a1408] leading-snug mb-2 group-hover:text-[#c4714a] transition-colors">
                            {post.title}
                          </h2>
                          <p className="text-[#8a6050] text-sm leading-relaxed mb-3">
                            {post.excerpt}
                          </p>
                          {post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {post.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs text-[#b0927a] border border-[#e8d5b5] rounded-full px-3 py-1"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}

          <NewsletterSignup source="blog-index" />
        </div>
      </main>
      <Footer />
    </>
  );
}
