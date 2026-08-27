import type { SchemaTypeDefinition } from "sanity";
import { projectType } from "./project";
import { blogPostType } from "./blogPost";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, blogPostType],
};
