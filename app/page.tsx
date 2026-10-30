import { getAllPosts } from "@/utils/markdown";
import Home from "./HomeClient";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({"path": "/", "title": "Software that makes complex work simple", "description": "Plannorium builds connected software for complex, high-stakes work. It starts with Curenium in healthcare, alongside Plannorium Sign and Plannorium ID."});
export default function HomePage() {
  const posts = getAllPosts().slice(0, 3).map(({ slug, date, title }) => ({ slug, date, title }));
  return <Home posts={posts} />;
}
