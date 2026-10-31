"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Search,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/utils/markdown";
import SiteShell from "@/components/premium/SiteShell";

interface BlogClientProps {
  initialPosts: BlogPost[];
}

export default function BlogClient({ initialPosts }: BlogClientProps) {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [realSearchQuery, setRealSearchQuery] = useState<string>("");

  const blogT = (key: string) => t(`blog.${key}`);
  const titles = (t("refresh.blogTitles") as Record<string, string>) || {};

  const categories = ["All", "Curenium", "Aenex", "Sign"];

  // Filter posts based on category and search query
  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" ||
      post.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesSearch =
      realSearchQuery === "" ||
      post.title.toLowerCase().includes(realSearchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(realSearchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(realSearchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const getLocalizedCategoryName = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "all":
        return blogT("all") || "All";
      case "curenium":
        return blogT("curenium") || "Curenium";
      case "aenex":
        return blogT("aenex") || "Aenex";
      case "fabrin":
        return blogT("fabrin") || "Fabrin";
      case "sign":
      case "plannorium sign":
        return blogT("sign") || "Sign";
      case "id":
      case "plannorium id":
        return blogT("id") || "ID";
      default:
        return cat;
    }
  };

  const isRtl = language === "ar";
  const isDefaultView = selectedCategory === "All" && realSearchQuery === "";
  const featuredPost = isDefaultView && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = isDefaultView ? filteredPosts.slice(1) : filteredPosts;

  const formatDate = (dateString: string) => {
    try {
      return new Intl.DateTimeFormat(language, {
        dateStyle: "medium",
        timeZone: "Africa/Lagos",
      }).format(new Date(dateString));
    } catch {
      return dateString;
    }
  };

  return (
    <SiteShell>
      <div className="blog-shell" dir={isRtl ? "rtl" : "ltr"}>
        {/* Header Intro */}
        <header className="blog-intro">
          <Link href="/" className="quiet-text-link">
            <ArrowLeft
              size={15}
              className={`transition-transform ${isRtl ? "rotate-180" : ""}`}
            />
            {blogT("backToEcosystem") || (isRtl ? "العودة للرئيسية" : "Back to Home")}
          </Link>
          <p className="blog-eyebrow">
            {isRtl ? "مدونة بلانوريوم" : "PLANNORIUM JOURNAL"}
          </p>
          <h1>
            {blogT("title")}{" "}
            <span style={{ color: "#10B981" }}>{blogT("titleAccent")}</span>
          </h1>
          <p>{blogT("description")}</p>
        </header>

        {/* Search & Category Filter Bar */}
        <div className="blog-filter-bar">
          <div className="blog-categories" role="tablist" aria-label="Article categories">
            {categories.map((category) => {
              const isActive =
                selectedCategory.toLowerCase() === category.toLowerCase();
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`blog-cat-btn ${isActive ? "active" : ""}`}
                >
                  {getLocalizedCategoryName(category)}
                </button>
              );
            })}
          </div>

          <div className="blog-search-box">
            <Search size={16} aria-hidden="true" />
            <input
              type="text"
              placeholder={isRtl ? "البحث في المقالات..." : "Search articles..."}
              value={realSearchQuery}
              onChange={(e) => setRealSearchQuery(e.target.value)}
              aria-label={isRtl ? "البحث في المقالات" : "Search articles"}
            />
          </div>
        </div>

        {/* Featured Article Card (Lead Article) */}
        {featuredPost && (
          <article className="featured-blog-card">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="featured-art"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={featuredPost.image || "/plannorium-og.png"}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1000px) 100vw, 600px"
              />
            </Link>

            <div className="featured-content">
              <div>
                <span className="featured-badge">
                  {getLocalizedCategoryName(featuredPost.category)}
                </span>
                <h2>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {titles[featuredPost.slug] || featuredPost.title}
                  </Link>
                </h2>
                <p>{featuredPost.description}</p>
              </div>

              <div className="featured-meta">
                <div className="blog-author-byline">
                  <div className="blog-author-avatar">
                    <Image
                      src="/mustapha.jpg"
                      alt={featuredPost.author}
                      fill
                      sizes="28px"
                    />
                  </div>
                  <span>{featuredPost.author}</span>
                </div>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar size={13} aria-hidden="true" />
                  <time dateTime={new Date(featuredPost.date).toISOString().slice(0, 10)}>
                    {formatDate(featuredPost.date)}
                  </time>
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} aria-hidden="true" />
                  <span>{featuredPost.readTime}</span>
                </span>
              </div>

              <div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="quiet-text-link"
                >
                  {blogT("readMore") || (isRtl ? "اقرأ المقال" : "Read article")}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Regular Articles Grid */}
        <div className="blog-grid">
          {gridPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <Link
                href={`/blog/${post.slug}`}
                className="blog-card-art"
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={post.image || "/plannorium-og.png"}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px"
                />
              </Link>

              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span className="blog-card-tag">
                    {getLocalizedCategoryName(post.category)}
                  </span>
                  <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>
                    {formatDate(post.date)}
                  </time>
                </div>

                <h3>
                  <Link href={`/blog/${post.slug}`}>
                    {titles[post.slug] || post.title}
                  </Link>
                </h3>

                <p>{post.description}</p>

                <div className="blog-card-footer">
                  <div className="blog-author-byline">
                    <div className="blog-author-avatar">
                      <Image
                        src="/mustapha.jpg"
                        alt={post.author}
                        fill
                        sizes="28px"
                      />
                    </div>
                    <span>{post.author}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="blog-card-cta">
                    {blogT("readMore") || (isRtl ? "اقرأ المزيد" : "Read")}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>
            <BookOpen size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg">
              {isRtl
                ? "لم يتم العثور على مقالات تطابق بحثك."
                : "No articles found matching your criteria."}
            </p>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
