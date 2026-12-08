import type { MetadataRoute } from "next";

/** Keep search engines out of the admin area. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/login"] } };
}
