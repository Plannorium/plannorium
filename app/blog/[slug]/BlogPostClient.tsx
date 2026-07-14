"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/utils/markdown";

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const { t, language } = useLanguage();
  const blogT = (key: string) => t(`blog.${key}`);
  
  const isRtl = language === "ar";

  const getLocalizedCategoryName = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "curenium":
        return blogT("curenium");
      case "security":
        return blogT("security");
      case "compliance":
        return blogT("compliance");
      default:
        return cat;
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand" dir={isRtl ? "rtl" : "ltr"}>
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-brand/5 blur-[150px] rounded-full" />
      </div>

      <div className="noise-overlay" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-24">
        {/* Navigation Link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brand font-bold hover:text-white transition-colors group"
          >
            <ArrowLeft
              size={16}
              className={`transition-transform ${isRtl ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"}`}
            />
            {isRtl ? "العودة للمدونات" : "Back to Blogs"}
          </Link>
        </motion.div>

        {/* Article Header */}
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="bg-brand/10 border border-brand/20 text-brand px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">
              {getLocalizedCategoryName(post.category)}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-tight mb-8">
              {post.title}
            </h1>
          </motion.div>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-6 text-sm font-mono text-mercury/40 border-y border-white/5 py-6"
          >
            <span className="flex items-center gap-2">
              <Calendar size={14} className="text-brand/50" />
              <span>{blogT("publishedOn")}:</span>
              <strong className="text-mercury/70">{post.date}</strong>
            </span>
            <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-white/10" />
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-brand/50" />
              <span>{post.readTime}</span>
            </span>
            <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-white/10" />
            <span className="flex items-center gap-2">
              <img src="/planner.jpeg" alt={post.author} className="w-6 h-6 rounded-full object-cover border border-white/10" />
              <span>{blogT("writtenBy")}:</span>
              <strong className="text-mercury/70">{post.author}</strong>
            </span>
          </motion.div>
        </header>

        {/* Cover Image */}
        {post.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="aspect-video w-full rounded-3xl overflow-hidden mb-16 border border-white/10 bg-zinc-900 shadow-premium"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        {/* Article Body Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="prose prose-invert prose-emerald max-w-none text-mercury/75 leading-relaxed text-lg"
        >
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </motion.div>

        {/* Bottom CTA / Return */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 pt-10 border-t border-white/5 text-center"
        >
          <p className="text-mercury/40 text-sm mb-6">
            {isRtl ? "هل تريد استكشاف المزيد من مواضيع التكنولوجيا والامتثال؟" : "Want to explore more technology and compliance topics?"}
          </p>
          <Link
            href="/blog"
            className="inline-flex py-4 px-8 bg-brand text-obsidian font-bold rounded-full hover:scale-105 transition-transform"
          >
            {isRtl ? "عرض جميع المقالات" : "View All Articles"}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
