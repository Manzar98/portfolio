/**
 * One-time migration: reads the existing mock MDX content in /content
 * and creates matching documents in Sanity.
 *
 * Usage:
 *   1. Fill in .env.local (see .env.local.example)
 *   2. Add SANITY_API_TOKEN to .env.local — create one at
 *      https://www.sanity.io/manage → your project → API → Tokens
 *      (permission: "Editor")
 *   3. npm run migrate
 *
 * Safe to re-run: uses createOrReplace, keyed by a deterministic _id
 * derived from the slug, so re-running just overwrites the same docs.
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { createClient } from "@sanity/client";
import "dotenv/config";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN in your environment.\n" +
      "Fill in .env.local (copy from .env.local.example) before running this script."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

function migrateDir(dirName: string, docType: "project" | "blogPost") {
  const dir = path.join(process.cwd(), "content", dirName);
  if (!fs.existsSync(dir)) return;

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);

      const doc = {
        _id: `${docType}-${slug}`,
        _type: docType,
        ...data,
        slug: { _type: "slug", current: slug },
        body: content.trim(),
      };

      await client.createOrReplace(doc);
      console.log(`✔ ${docType}: ${slug}`);
    })
  );
}

async function main() {
  console.log("Migrating projects...");
  await migrateDir("projects", "project");

  console.log("Migrating blog posts...");
  await migrateDir("blog", "blogPost");

  console.log("\nDone. Check your Sanity Studio at /studio.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
