import fs from "fs";
import path from "path";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
  author: string;
  image: string;
  readTime: string;
  content: string; // HTML string
}

function parseFrontMatter(fileContent: string) {
  const match = fileContent.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match)
    return { data: {} as Record<string, string>, content: fileContent };

  const frontMatterBlock = match[1];
  const body = fileContent.slice(match[0].length);
  const data: Record<string, string> = {};

  frontMatterBlock.split("\n").forEach((line) => {
    const colonIndex = line.indexOf(":");
    if (colonIndex > -1) {
      const key = line.slice(0, colonIndex).trim();
      const value = line
        .slice(colonIndex + 1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      data[key] = value;
    }
  });

  return { data, content: body };
}

function convertMarkdownToHtml(md: string): string {
  let html = md.trim().replace(/\r\n/g, "\n");

  // Escape HTML entities to prevent injection/breaking layout
  html = html
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Custom containers
  html = html.replace(
    /^\s*:::takeaways\s*\r?\n([\s\S]*?)\r?\n\s*:::/gm,
    '<div class="glass-island border border-brand/20 p-8 rounded-3xl my-10 bg-linear-to-br from-brand/5 to-transparent">\n$1\n</div>'
  );

  // Headings
  html = html.replace(
    /^#### (.*$)/gim,
    '<h4 class="text-lg font-bold text-white mt-8 mb-3 font-display">$1</h4>',
  );
  html = html.replace(
    /^### (.*$)/gim,
    '<h3 class="text-xl md:text-2xl font-bold text-white mt-10 mb-4 font-display">$1</h3>',
  );
  html = html.replace(
    /^## (.*$)/gim,
    '<h2 class="text-2xl md:text-3xl font-bold text-white mt-12 mb-4 font-display">$1</h2>',
  );
  html = html.replace(
    /^# (.*$)/gim,
    '<h1 class="text-3xl md:text-4xl font-bold text-white mt-16 mb-6 font-display">$1</h1>',
  );

  // Bold / Italic
  html = html.replace(
    /\*\*(.*?)\*\*/g,
    '<strong class="text-white font-bold">$1</strong>',
  );
  html = html.replace(
    /\*(.*?)\*/g,
    '<em class="italic text-mercury/80">$1</em>',
  );

  // Blockquotes
  html = html.replace(
    /^&gt;\s+(.*$)/gim,
    '<blockquote class="border-l-4 border-brand pl-6 my-6 italic text-mercury/60 bg-white/2 py-2 pr-4 rounded-r-xl">$1</blockquote>',
  );

  // Links: [Text](URL)
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" class="text-brand hover:text-brand-light hover:underline transition-colors font-semibold">$1</a>',
  );

  // Tables: | col1 | col2 | ...
  html = html.replace(
    /^\|(.+)\|\r?\n\|[-| :]+\|\r?\n((?:\|.+\|\r?\n?)*)/gm,
    (_match, headerRow, bodyRows) => {
      const headers: string[] = headerRow
        .split("|")
        .map((h: string) => h.trim())
        .filter(Boolean);
      const rows: string[][] = bodyRows
        .trim()
        .split("\n")
        .filter((r: string) => r.trim())
        .map((row: string) =>
          row
            .split("|")
            .map((c: string) => c.trim())
            .filter(Boolean),
        );
      let table =
        '<div class="overflow-x-auto my-8"><table class="w-full text-sm border-collapse">\n<thead>\n<tr>';
      headers.forEach((h) => {
        table += `<th class="border border-white/10 bg-white/5 px-4 py-3 text-left font-bold text-white">${h}</th>`;
      });
      table += "</tr>\n</thead>\n<tbody>\n";
      rows.forEach((row, ri) => {
        table += `<tr class="${ri % 2 === 0 ? "bg-white/2" : "bg-transparent"}">`;
        row.forEach((cell) => {
          table += `<td class="border border-white/10 px-4 py-3 text-mercury/70">${cell}</td>`;
        });
        table += "</tr>\n";
      });
      table += "</tbody>\n</table></div>";
      return table;
    },
  );

  // Lists (Unordered & Ordered)
  let inList = false;
  let listType = "";
  const lines = html.split("\n");
  const processedLines = lines.map((line) => {
    const trimmed = line.trim();
    const ulMatch = trimmed.match(/^[\-\*]\s+(.*)$/);
    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (ulMatch || olMatch) {
      const content = ulMatch ? ulMatch[1] : olMatch![1];
      const tag = ulMatch ? "ul" : "ol";
      const wrapperTag = ulMatch
        ? '<ul class="list-disc pl-6 my-6 space-y-3 text-mercury/70">'
        : '<ol class="list-decimal pl-6 my-6 space-y-3 text-mercury/70">';
      if (!inList || listType !== tag) {
        if (inList) {
          const closeTag = listType === "ul" ? "</ul>" : "</ol>";
          inList = false;
          return closeTag + "\n" + wrapperTag + `<li class="leading-relaxed">${content}</li>`;
        }
        inList = true;
        listType = tag;
        return wrapperTag + `<li class="leading-relaxed">${content}</li>`;
      }
      return `<li class="leading-relaxed">${content}</li>`;
    } else {
      if (inList) {
        inList = false;
        const closeTag = listType === "ul" ? "</ul>" : "</ol>";
        return closeTag + "\n" + line;
      }
      return line;
    }
  });
  if (inList) {
    const closeTag = listType === "ul" ? "</ul>" : "</ol>";
    processedLines.push(closeTag);
  }
  html = processedLines.join("\n");

  // Paragraphs
  const blocks = html.split(/\n\n+/);
  html = blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      // If it already starts with a block tag, do not wrap in <p>
      if (/^&lt;blockquote/i.test(trimmed) || /^<[a-z]+/i.test(trimmed)) {
        return trimmed;
      }
      return `<p class="leading-relaxed mb-6 text-lg text-mercury/70">${trimmed}</p>`;
    })
    .filter(Boolean)
    .join("\n");

  return html;
}

const getBlogDirectory = () => path.join(process.cwd(), "content", "blog");

export function getAllPosts(): BlogPost[] {
  const dir = getBlogDirectory();
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir);
  const posts: BlogPost[] = [];

  files.forEach((file) => {
    if (file.endsWith(".mdx") || file.endsWith(".md")) {
      const filePath = path.join(dir, file);
      const fileContent = fs.readFileSync(filePath, "utf8");
      const { data, content } = parseFrontMatter(fileContent);
      const slug = file.replace(/\.mdx?$/, "");

      posts.push({
        slug,
        title: data.title || "Untitled",
        date: data.date || "",
        category: data.category || "General",
        description: data.description || "",
        author: data.author || "Plannorium Team",
        image: data.image || "",
        readTime: data.readTime || "3 min read",
        content: convertMarkdownToHtml(content),
      });
    }
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const dir = getBlogDirectory();
  const filePaths = [
    path.join(dir, `${slug}.mdx`),
    path.join(dir, `${slug}.md`),
  ];

  let filePath = "";
  for (const fp of filePaths) {
    if (fs.existsSync(fp)) {
      filePath = fp;
      break;
    }
  }

  if (!filePath) return null;

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = parseFrontMatter(fileContent);

  return {
    slug,
    title: data.title || "Untitled",
    date: data.date || "",
    category: data.category || "General",
    description: data.description || "",
    author: data.author || "Plannorium Team",
    image: data.image || "",
    readTime: data.readTime || "3 min read",
    content: convertMarkdownToHtml(content),
  };
}
