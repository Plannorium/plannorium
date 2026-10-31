import { getAllPosts } from "@/utils/markdown";
import Home from "./HomeClient";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  path: "/",
  title: "We build Products for industries that engage in complex & Boring work",
  description: "Plannorium builds specialized tools for the critical, unglamorous workflows where standard software breaks down.",
});
export default function HomePage() {
  const posts = getAllPosts().slice(0, 3).map(({ slug, date, title, image }) => ({ slug, date, title, image }));
  return <Home posts={posts} />;
}
