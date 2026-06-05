import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type BlogCategory = "leadership" | "wellness" | "culture" | "growth";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  cover_image: string | null;
  author: string;
  read_minutes: number;
  published_at: string | null;
}

const POST_COLUMNS =
  "id, slug, title, excerpt, content, category, cover_image, author, read_minutes, published_at";

export const listBlogPosts = createServerFn({ method: "GET" })
  .inputValidator((input: { category?: BlogCategory } | undefined) =>
    z
      .object({
        category: z.enum(["leadership", "wellness", "culture", "growth"]).optional(),
      })
      .parse(input ?? {}),
  )
  .handler(async ({ data }): Promise<BlogPost[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let query = supabaseAdmin
      .from("blog_posts")
      .select(POST_COLUMNS)
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (data.category) query = query.eq("category", data.category);
    const { data: rows, error } = await query;
    if (error) throw new Error(error.message);
    return (rows ?? []) as BlogPost[];
  });

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) =>
    z.object({ slug: z.string().min(1).max(200) }).parse(input),
  )
  .handler(async ({ data }): Promise<BlogPost | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("blog_posts")
      .select(POST_COLUMNS)
      .eq("slug", data.slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return (row as BlogPost | null) ?? null;
  });

export const listBlogSlugs = createServerFn({ method: "GET" }).handler(
  async (): Promise<Array<{ slug: string; published_at: string | null }>> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("slug, published_at")
      .eq("published", true);
    if (error) throw new Error(error.message);
    return data ?? [];
  },
);

export const CATEGORY_META: Record<
  BlogCategory,
  { label: string; tagline: string; description: string }
> = {
  leadership: {
    label: "Leadership",
    tagline: "Executive presence, decisions, and leading teams",
    description:
      "Practical writing on executive presence, decision-making, and leading teams with clarity from The Esther Festus Consultancy.",
  },
  wellness: {
    label: "Wellness & Burnout",
    tagline: "Sustainable performance, recovery, and mental health for leaders",
    description:
      "Articles on preventing burnout, building recovery rhythms, and protecting leader wellbeing without sacrificing performance.",
  },
  culture: {
    label: "Organizational Culture",
    tagline: "Building healthy teams and cultures",
    description:
      "Insights on building healthy organizational cultures, psychological safety, and teams people want to belong to.",
  },
  growth: {
    label: "Personal Growth",
    tagline: "Clarity, identity, and emotional strength",
    description:
      "Essays on clarity, identity, and emotional strength for leaders growing beyond their role.",
  },
};

export const CATEGORIES: BlogCategory[] = ["leadership", "wellness", "culture", "growth"];