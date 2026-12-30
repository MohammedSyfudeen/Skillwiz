"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import {
  featuredArticles,
  secondaryArticles,
  knowledgeArticles,
} from "@/lib/blog-articles";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const handleDownloadDummyFile = (title: string, subtitle: string) => {
    const slug = subtitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const content = [
      `SkillKwiz Blog Resource`,
      `========================`,
      ``,
      `Article: ${title}`,
      `Topic: ${subtitle}`,
      ``,
      `This is a sample downloadable resource provided by SkillKwiz.`,
      `Continuous skill development and verified assessments help professionals`,
      `and employers make smarter, faster hiring decisions.`,
      ``,
      `© ${new Date().getFullYear()} SkillKwiz — Verified Skills, Simplified Hiring`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug || "skillkwiz-article"}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-center mb-4">
              Mastering Knowledge &amp; Growth
            </h2>
            <p className="text-center max-w-3xl mx-auto mb-8">
              In a world of constant change, continuous learning is the key to
              success...
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-10">
              {featuredArticles.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArticles.map((post, index) => (
                <div
                  key={post.slug}
                  className="flex flex-col group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block relative mb-4 overflow-hidden rounded-lg"
                  >
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-lg font-bold mb-1 text-gray-900 hover:text-[#00418d] hover:underline inline-flex items-start gap-1"
                  >
                    <span>{post.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#00418d]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadDummyFile(post.title, post.subtitle)
                    }
                    className="self-start inline-flex items-center gap-1.5 text-sm text-[#00418d] font-medium hover:underline cursor-pointer text-left"
                  >
                    <span>{post.subtitle}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {secondaryArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex flex-col h-full group"
              >
                <div className="relative h-60 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={post.img}
                    alt={post.title}
                    width={580}
                    height={240}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[#00418d] group-hover:underline inline-flex items-start gap-1.5">
                  <span>{post.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1.5 text-[#00418d]" />
                </h3>
                <p className="text-sm text-[#00418d] font-medium mb-4 group-hover:underline">
                  {post.subtitle}
                </p>
              </Link>
            ))}
          </div>

          {/* Knowledge Articles */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-4">
              Mastering Knowledge &amp; Growth
            </h2>
            <p className="max-w-4xl mb-8">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {knowledgeArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="flex gap-4 items-center p-2 -mx-2 rounded-lg hover:bg-blue-50/70 transition-colors group"
                >
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={article.img}
                      alt={article.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-[#00418d] font-medium mb-1">
                      {article.subtitle}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#00418d] group-hover:underline inline-flex items-start gap-1">
                      <span>{article.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#00418d]" />
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
