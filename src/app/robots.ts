import type { MetadataRoute } from "next";

/** Lets search engines crawl the site, except private pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/profile", "/venues/create"] },
  };
}
