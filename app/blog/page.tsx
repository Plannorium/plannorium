import { getAllPosts } from "@/utils/markdown";
import BlogClient from "./BlogClient";

export const metadata = {
  title: "Blog | Plannorium",
  description: "Deep dives into clinical safety, data compliance, and technical engineering inside the healthcare and commerce sectors.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  return <BlogClient initialPosts={posts} />;
}
