import { getAllPosts } from "@/utils/markdown";
import Home from "./HomeClient";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  path: "/",
  title: "We build startups and teams for industries that engage in complex work",
  description: "Plannorium builds startups, teams, and connected software for industries that engage in complex, high-stakes work.",
});
export default function HomePage() {
  const posts = getAllPosts().slice(0, 3).map(({ slug, date, title, image }) => ({ slug, date, title, image }));
  return <Home posts={posts} />;
}
