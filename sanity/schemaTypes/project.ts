import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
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
          { title: "SaaS", value: "saas" },
          { title: "Landing page", value: "landing" },
          { title: "Agency", value: "agency" },
          { title: "E-commerce", value: "ecommerce" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categoryLabel",
      title: "Category label (badge text)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "year",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Gallery images",
      description: "Additional images shown on the project's case study page.",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "client", type: "string" }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "timeline", type: "string" }),
    defineField({
      name: "deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "body",
      title: "Full case study (Markdown/MDX)",
      description:
        'Written in Markdown. Leave empty or containing "coming soon" to show the placeholder state.',
      type: "text",
      rows: 20,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "categoryLabel", media: "image" },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle,
        // Legacy documents still store `image` as a plain URL string rather
        // than a Sanity image asset — only pass media through once it's a
        // real asset, or Studio's preview crashes trying to render it.
        media: media && typeof media === "object" && "asset" in media ? media : undefined,
      };
    },
  },
});
