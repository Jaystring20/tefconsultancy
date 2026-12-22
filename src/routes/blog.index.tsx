import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import logoImg from "@/assets/logo.png";
import {
  listBlogPosts,
  type BlogPost,
  CATEGORIES,
  CATEGORY_META,
} from "@/lib/blog.functions";

const blogIndexQuery = queryOptions({
  queryKey: ["blog", "all"],
  queryFn: () => listBlogPosts({ data: {} }),
});

export const Route = createFileRoute("/blog/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(blogIndexQuery),
  head: () => ({
    meta: [
      { title: "Leadership & Wellness Blog | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "Articles and essays on leadership, wellness, burnout prevention, organizational culture, and personal growth , written by Esther Festus.",
      },
      {
        property: "og:title",
        content: "Leadership & Wellness Blog | The Esther Festus Consultancy",
      },
      {
        property: "og:description",
        content:
          "Articles and essays on leadership, wellness, burnout prevention, organizational culture, and personal growth.",
      },
      { property: "og:url", content: "https://tefconsultancy.lovable.app/blog" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Leadership & Wellness Blog | The Esther Festus Consultancy",
      },
    ],
    links: [
      { rel: "canonical", href: "https://tefconsultancy.lovable.app/blog" },
    ],
  }),
  errorComponent: ({ error }) => (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : "This page could not be loaded."}</p>
    </main>
  ),
  notFoundComponent: () => (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">No posts yet.</p>
    </main>
  ),
  component: BlogIndex,
});

function BlogIndex() {
  const { data: posts } = useSuspenseQuery(blogIndexQuery);
  return (
    <main className="min-h-screen bg-background">
      <BlogHeader />
      <section className="max-w-6xl mx-auto px-6 lg:px-10 pt-32 pb-12">
        <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-4">The Journal</p>
        <h1 className="font-display text-4xl md:text-6xl leading-tight max-w-3xl">
          Leadership, wellness, and the work of leading without burnout.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
          Essays, frameworks, and field notes from working with CEOs, founders,
          and senior leaders.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-10">
        <div className="flex flex-wrap gap-2">
          <span className="px-4 py-2 text-xs uppercase tracking-[0.2em] bg-foreground text-background">
            All
          </span>
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to="/blog/category/$category"
              params={{ category: c }}
              className="px-4 py-2 text-xs uppercase tracking-[0.2em] border border-border hover:border-gold hover:text-gold transition-colors"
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

export function PostGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No articles yet.</p>;
  }
  return (
    <div className="grid md:grid-cols-2 gap-px bg-border">
      {posts.map((post) => (
        <article key={post.id} className="bg-background p-8 md:p-10 flex flex-col">
          <Link
            to="/blog/category/$category"
            params={{ category: post.category }}
            className="text-[11px] uppercase tracking-[0.25em] text-gold hover:underline w-fit"
          >
            {CATEGORY_META[post.category].label}
          </Link>
          <h2 className="mt-4 font-display text-2xl md:text-3xl leading-snug">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="hover:text-gold transition-colors"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{post.excerpt}</p>
          <div className="mt-auto pt-6 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {post.read_minutes} min read
              {post.published_at
                ? ` · ${new Date(post.published_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}`
                : ""}
            </span>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="inline-flex items-center gap-1 text-foreground hover:text-gold transition-colors"
            >
              Read <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BlogHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoImg} alt="The Esther Festus Consultancy" width={36} height={36} className="rounded-full" />
          <span className="font-display tracking-tight">Esther Festus</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <Link to="/blog" className="hover:text-gold transition-colors">Journal</Link>
          <Link to="/resources" className="hover:text-gold transition-colors">Resources</Link>
        </nav>
        <Link to="/" className="text-xs uppercase tracking-[0.2em] inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-3 h-3" /> Home
        </Link>
      </div>
    </header>
  );
}

export function BlogFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-4 h-4 text-gold" />
          <p className="text-sm text-muted-foreground">
            New essays on leadership, wellness, and culture.
          </p>
        </div>
        <Link to="/" className="text-xs uppercase tracking-[0.25em] text-gold hover:underline">
          Work with Esther →
        </Link>
      </div>
    </footer>
  );
}