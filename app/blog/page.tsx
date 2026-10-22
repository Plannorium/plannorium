import { getAllPosts } from "@/utils/markdown";
import BlogClient from "./BlogClient";


export default function BlogIndexPage() {
  const posts = getAllPosts();
  return <BlogClient initialPosts={posts} />;
}
