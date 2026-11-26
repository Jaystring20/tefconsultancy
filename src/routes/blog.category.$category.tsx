import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import {
  listBlogPosts,
  CATEGORIES,
  CATEGORY_META,
  type BlogCategory,
} from "@/lib/blog.functions";
import { PostGrid, BlogHeader, BlogFooter } from "./blog.index";

const categoryQuery = (category: BlogCategory) =>
  queryOptions({
    queryKey: ["blog", "category", category],
    queryFn: () => listBlogPosts({ data: { category } }),
  });

function isCategory(value: string): value is BlogCategory {
  return (CATEGORIES as string[]).includes(value);
}

export const Route = createFileRoute("/blog/category/$category")({
  loader: ({ context, params }) => {
    if (!isCategory(params.category)) throw notFound();
    return context.queryClient.ensureQueryData(categoryQuery(params.category));
  },
  head: ({ params }) => {
    if (!isCategory(params.category)) return { meta: [
      { title: "Unavailable Category — The Esther Festus Consultancy Journal" },
      { name: "description", content: "This category is unavailable in The Esther Festus Consultancy Journal." },
      { property: "og:title", content: "Unavailable Category — The Esther Festus Consultancy Journal" },
      { property: "og:description", content: "This category is currently unavailable in the Journal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ] };
    const meta = CATEGORY_META[params.category];
    const url = `https://tefconsultancy.lovable.app/blog/category/${params.category}`;
    return {
      meta: [
        { title: `${meta.label} — The Esther Festus Consultancy Journal` },
        { name: "description", content: meta.description },
        { property: "og:title", content: `${meta.label} — Articles by Esther Festus` },
        { property: "og:description", content: meta.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: `${meta.label} — Articles by Esther Festus` },
        { name: "twitter:description", content: meta.description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  errorComponent: ({ error }) => (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : "This page could not be loaded."}</p>
    </main>
  ),
  notFoundComponent: () => (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">Category not found.</p>
    </main>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  if (!isCategory(category)) return null;
  const meta = CATEGORY_META[category];
  const { data: posts } = useSuspenseQuery(categoryQuery(category));

  return (
    <main className="min-h-screen bg-background">
      <BlogHeader />
      <section className="max-w-6xl mx-auto px-6 lg:px-10 pt-32 pb-12">
        <Link to="/blog" className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-gold">
          ← Journal
        </Link>
        <p className="text-[11px] uppercase tracking-[0.3em] text-gold mt-6 mb-4">{meta.label}</p>
        <h1 className="font-display text-4xl md:text-6xl leading-tight max-w-3xl">
          {meta.tagline}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl">{meta.description}</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-10">
        <div className="flex flex-wrap gap-2">
          <Link
            to="/blog"
            className="px-4 py-2 text-xs uppercase tracking-[0.2em] border border-border hover:border-gold hover:text-gold transition-colors"
          >
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to="/blog/category/$category"
              params={{ category: c }}
              className={
                c === category
                  ? "px-4 py-2 text-xs uppercase tracking-[0.2em] bg-foreground text-background"
                  : "px-4 py-2 text-xs uppercase tracking-[0.2em] border border-border hover:border-gold hover:text-gold transition-colors"
              }
            >
              {CATEGORY_META[c].label}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-32">
        <PostGrid posts={posts} />
      </section>

      <BlogFooter />
    </main>
  );
}