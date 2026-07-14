"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Search,
  BookOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/utils/markdown";

interface BlogClientProps {
  initialPosts: BlogPost[];
}

export default function BlogClient({ initialPosts }: BlogClientProps) {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("All");
  const [realSearchQuery, setRealSearchQuery] = useState<string>("");

  const blogT = (key: string) => t(`blog.${key}`);

  const categories = ["All", "Curenium", "Aenex", "Sign"];

  // Filter posts based on category and search query
  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" ||
      post.category.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory.toLowerCase() === "sign" &&
        post.category.toLowerCase().includes("sign"));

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
        return blogT("all");
      case "curenium":
        return blogT("curenium");
      case "aenex":
        return blogT("aenex");
      case "fabrin":
        return blogT("fabrin");
      case "sign":
      case "plannorium sign":
        return blogT("sign");
      case "id":
      case "plannorium id":
        return blogT("id");
      default:
        return cat;
    }
  };

  const isRtl = language === "ar";

  return (
    <div
      className="min-h-screen bg-obsidian text-mercury/80 selection:bg-brand/30 selection:text-brand"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand/5 blur-[150px] rounded-full" />
      </div>

      <div className="noise-overlay" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand font-bold mb-8 hover:text-white transition-colors group"
          >
            <ArrowLeft
              size={16}
              className={`transition-transform ${isRtl ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"}`}
            />
            {blogT("backToEcosystem")}
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              {/* <span className="text-brand font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                {isRtl ? "مدونة بلانوريوم" : "PLANNORIUM BLOG"}
              </span> */}
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                {blogT("title")}{" "}
                <span className="text-gradient-brand">
                  {blogT("titleAccent")}
                </span>
              </h1>
              <p className="text-mercury/40 max-w-2xl text-lg mt-4 leading-relaxed">
                {blogT("description")}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search
                className={`absolute top-1/2 -translate-y-1/2 text-mercury/30 w-5 h-5 ${isRtl ? "right-4" : "left-4"}`}
              />
              <input
                type="text"
                placeholder={
                  isRtl ? "البحث عن مقالات..." : "Search articles..."
                }
                value={realSearchQuery}
                onChange={(e) => setRealSearchQuery(e.target.value)}
                className={`w-full bg-white/2 border border-white/10 rounded-full py-3 text-white placeholder-mercury/30 text-sm focus:outline-none focus:border-brand/40 focus:ring-1 focus:ring-brand/40 transition-all ${isRtl ? "pr-12 pl-4" : "pl-12 pr-4"}`}
              />
            </div>
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-3 mb-16 border-b border-white/5 pb-8"
        >
          {categories.map((category) => {
            const isActive =
              selectedCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  isActive
                    ? "bg-brand text-obsidian shadow-brand"
                    : "bg-white/5 border border-white/10 text-mercury/60 hover:text-white hover:border-white/20"
                }`}
              >
                {getLocalizedCategoryName(category)}
              </button>
            );
          })}
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group flex flex-col bg-white/2 border border-white/5 rounded-3xl overflow-hidden hover:border-brand/20 hover:bg-white/3 transition-all duration-500 cursor-pointer"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-col flex-grow"
                >
                  {/* Post Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    <img
                      src={
                        post.image ||
                        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div
                      className={`absolute top-4 ${isRtl ? "right-4" : "left-4"}`}
                    >
                      <span className="bg-brand/10 backdrop-blur-md border border-brand/20 text-brand px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {getLocalizedCategoryName(post.category)}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs font-mono text-mercury/40 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-brand transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-mercury/50 leading-relaxed mb-6 line-clamp-3">
                      {post.description}
                    </p>

                    {/* Bottom Row */}
                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-xs text-mercury/40">
                        <img
                          src="/planner.jpeg"
                          alt={post.author}
                          className="w-5 h-5 rounded-full object-cover border border-white/10"
                        />
                        {post.author}
                      </span>

                      <div className="inline-flex items-center gap-1 text-xs font-black text-brand uppercase tracking-wider group-hover:text-white transition-colors">
                        {blogT("readMore")}
                        <ArrowLeft
                          size={12}
                          className={`transition-transform rotate-180 ${isRtl ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"}`}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center glass-island rounded-3xl border border-white/5"
            >
              <BookOpen
                size={48}
                className="mx-auto text-mercury/20 mb-4 animate-pulse"
              />
              <p className="text-mercury/40 text-lg">
                {isRtl
                  ? "لم يتم العثور على مقالات تطابق بحثك."
                  : "No articles found matching your criteria."}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
