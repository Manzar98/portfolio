import { defineQuery } from "next-sanity";

export const ALL_PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(year desc) {
    "slug": slug.current,
    title,
    category,
    categoryLabel,
    tags,
    year,
    image,
    gallery,
    summary,
    client,
    role,
    timeline,
    deliverables,
    body
  }
`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    category,
    categoryLabel,
    tags,
    year,
    image,
    gallery,
    summary,
    client,
    role,
    timeline,
    deliverables,
    body
  }
`);

export const ALL_POSTS_QUERY = defineQuery(`
  *[_type == "blogPost"] | order(date desc) {
    "slug": slug.current,
    title,
    category,
    date,
    excerpt,
    image,
    readTime,
    body
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    category,
    date,
    excerpt,
    image,
    readTime,
    body
  }
`);
