"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/utils/markdown";
import SiteShell from "@/components/premium/SiteShell";

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const { t, language } = useLanguage();
  const blogT = (key: string) => t(`blog.${key}`);
  const titles = (t("refresh.blogTitles") as Record<string, string>) || {};

  const isRtl = language === "ar";

  const getLocalizedCategoryName = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "curenium":
        return blogT("curenium") || "Curenium";
      case "aenex":
        return blogT("aenex") || "Aenex";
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
      <article className="post-shell" dir={isRtl ? "rtl" : "ltr"}>
        {/* Navigation */}
        <header className="post-header">
          <Link href="/blog" className="quiet-text-link">
            <ArrowLeft
              size={15}
              className={`transition-transform ${isRtl ? "rotate-180" : ""}`}
            />
            {blogT("backToBlogs") || (isRtl ? "العودة للمدونة" : "Back to Journal")}
          </Link>

          <div>
            <span className="post-tag">
              {getLocalizedCategoryName(post.category)}
            </span>
            <h1>{titles[post.slug] || post.title}</h1>
          </div>

          {/* Meta Byline */}
          <div className="post-byline">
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
            <span>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} aria-hidden="true" />
              <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>
                {formatDate(post.date)}
              </time>
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>
        </header>

        {/* Hero Cover Image */}
        {post.image && (
          <div className="post-hero-image">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 860px"
            />
          </div>
        )}

        {/* Body Content */}
        <div
          className="post-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Footer CTA */}
        <div className="post-bottom-cta">
          <p style={{ color: "var(--muted)", marginBottom: "20px" }}>
            {isRtl
              ? "هل تريد استكشاف المزيد من مواضيع الهندسة والامتثال؟"
              : "Explore more insights on engineering for complex industries."}
          </p>
          <Link href="/blog" className="quiet-text-link" style={{ fontSize: "16px" }}>
            {isRtl ? "عرض جميع المقالات" : "View all articles"}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
