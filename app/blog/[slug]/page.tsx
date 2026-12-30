import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { allBlogArticles, getArticleBySlug } from "@/lib/blog-articles";

export function generateStaticParams() {
  return allBlogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = allBlogArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <article className="w-full bg-white pt-28 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#00418d] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mb-3">
          <span className="inline-flex items-center gap-1 bg-[#c3dfff] text-[#00418d] font-semibold px-3 py-1 rounded-full">
            <Tag className="w-3.5 h-3.5" />
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-3 leading-tight">
          {article.title}
        </h1>
        <p className="text-lg text-gray-600 mb-8">{article.excerpt}</p>

        <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-md mb-8">
          <Image
            src={article.img}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-5 text-gray-800 leading-relaxed text-base mb-12">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold text-[#00418d] mb-6">
            More Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group block"
              >
                <div className="relative h-36 rounded-lg overflow-hidden mb-3">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00418d] group-hover:underline">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{item.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
