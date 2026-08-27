import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // `false` = always fetch fresh content (fine for a portfolio's traffic level).
  // Flip to `true` later if you add Sanity's CDN for higher-traffic caching.
  useCdn: false,
});
