import { defineField, defineType } from "sanity";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "Design", value: "Design" },
          { title: "Dev", value: "Dev" },
          { title: "Freelance", value: "Freelance" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image URL",
      description: "A direct image URL (e.g. an Unsplash link).",
      type: "url",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readTime",
      title: "Read time (e.g. \"5 min read\")",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Full article (Markdown/MDX)",
      description:
        'Written in Markdown. Leave empty or containing "coming soon" to show the placeholder state.',
      type: "text",
      rows: 20,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category" },
  },
});
