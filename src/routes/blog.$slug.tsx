import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { getBlogPost, CATEGORY_META } from "@/lib/blog.functions";
import { BlogHeader, BlogFooter } from "./blog.index";

const postQuery = (slug: string) =>
  queryOptions({
    queryKey: ["blog", "post", slug],
    queryFn: async () => {
      const post = await getBlogPost({ data: { slug } });
      if (!post) throw notFound();
      return post;
    },
  });

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(postQuery(params.slug)),
  head: ({ params, loaderData }) => {
    const post = loaderData;
    const url = `https://tefconsultancy.lovable.app/blog/${params.slug}`;
    if (!post) {
      return {
        meta: [
          { title: "Unavailable Article — The Esther Festus Consultancy" },
          { name: "description", content: "This article is currently unavailable in The Esther Festus Consultancy Journal." },
          { property: "og:title", content: "Unavailable Article — The Esther Festus Consultancy" },
          { property: "og:description", content: "This article is currently unavailable in the Journal." },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary" },
          { name: "robots", content: "noindex" },
        ],
        links: [{ rel: "canonical", href: url }],
      };
    }
    const fullTitle = `${post.title} — Esther Festus`;
    return {
      meta: [
        { title: fullTitle },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "article:author", content: post.author },
        ...(post.published_at
          ? [{ property: "article:published_time", content: post.published_at }]
          : []),
        { property: "article:section", content: CATEGORY_META[post.category].label },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.excerpt },
        ...(post.cover_image?.startsWith("https://")
          ? [
              { property: "og:image", content: post.cover_image },
              { name: "twitter:image", content: post.cover_image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            author: { "@type": "Person", name: post.author },
            datePublished: post.published_at,
            articleSection: CATEGORY_META[post.category].label,
            mainEntityOfPage: url,
            ...(post.cover_image ? { image: post.cover_image } : {}),
          }),
        },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : "This page could not be loaded."}</p>
    </main>
  ),
  notFoundComponent: () => (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 gap-4">
      <h1 className="font-display text-3xl">Article not found</h1>
      <Link to="/blog" className="text-xs uppercase tracking-[0.25em] text-gold hover:underline">
        ← Back to journal
      </Link>
    </main>
  ),
  component: PostPage,
});

function renderMarkdown(md: string): string {
  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const inline = (s: string) =>
    escape(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  const lines = md.split("\n");
  const out: string[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${inline(para.join(" "))}</p>`);
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      out.push(`<ul>${list.join("")}</ul>`);
      list = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushList();
      out.push(`<h2>${inline(line.slice(3))}</h2>`);
    } else if (line.startsWith("# ")) {
      flushPara();
      flushList();
      out.push(`<h2>${inline(line.slice(2))}</h2>`);
    } else if (/^[-*]\s+/.test(line)) {
      flushPara();
      list.push(`<li>${inline(line.replace(/^[-*]\s+/, ""))}</li>`);
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return out.join("\n");
}

function PostPage() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));
  const html = renderMarkdown(post.content);

  return (
    <main className="min-h-screen bg-background">
      <BlogHeader />
      <article className="max-w-3xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        <Link
          to="/blog/category/$category"
          params={{ category: post.category }}
          className="text-[11px] uppercase tracking-[0.3em] text-gold hover:underline"
        >
          {CATEGORY_META[post.category].label}
        </Link>
        <h1 className="mt-6 font-display text-4xl md:text-5xl leading-tight">
          {post.title}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p>
        <div className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {post.author}
          {post.published_at
            ? ` · ${new Date(post.published_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}`
            : ""}
          {" · "}
          {post.read_minutes} min read
        </div>
        {post.cover_image ? (
          <img
            src={post.cover_image}
            alt={post.title}
            className="mt-10 w-full h-auto"
            loading="lazy"
          />
        ) : null}
        <div
          className="mt-12 font-body text-[17px] leading-[1.8] text-foreground/90 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:mb-6 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_li]:mb-2"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link to="/blog" className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold">
            ← All articles
          </Link>
          <Link to="/" className="text-xs uppercase tracking-[0.25em] text-gold hover:underline">
            Work with Esther →
          </Link>
        </div>
      </article>
      <BlogFooter />
    </main>
  );
}