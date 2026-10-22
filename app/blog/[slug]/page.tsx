import { pageMetadata } from "@/lib/seo";
import { getPostBySlug, getAllPosts } from "@/utils/markdown";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) notFound();
  const metadata = pageMetadata({ path: `/blog/${slug}`, title: post.title, description: post.description });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.date || undefined } };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
