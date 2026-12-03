import { getAllPosts } from "@/utils/markdown";
import Home from "./HomeClient";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  path: "/",
  title: "Software for the complex, unglamorous work that keeps industries running",
  description: "Plannorium builds one focused product for each kind of work: Curenium for healthcare, Plannorium Sign for agreements, Aenex for team knowledge and Fabrin for commerce.",
});
export default function HomePage() {
  const posts = getAllPosts().slice(0, 3).map(({ slug, date, title, image }) => ({ slug, date, title, image }));
  return <Home posts={posts} />;
}
