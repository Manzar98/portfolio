import { client } from "@/sanity/lib/client";
import { ALL_POSTS_QUERY, POST_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import type { BlogPost } from "@/types/content";

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await client.fetch(ALL_POSTS_QUERY);
  return posts.map(({ body: _body, ...fm }: { body?: string | null } & BlogPost) => fm);
}

export async function getPostBySlug(
  slug: string
): Promise<{ post: BlogPost; content: string } | null> {
  const result = await client.fetch(POST_BY_SLUG_QUERY, { slug });
  if (!result) return null;

  const { body, ...fm } = result;

  return { post: fm, content: body ?? "" };
}
