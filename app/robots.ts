import type { MetadataRoute } from "next"
import { site } from "@/lib/portfolio-content"

export default function robots(): MetadataRoute.Robots {
  // The previously missing robots.txt did not restrict training crawlers. Preserve
  // that policy while making search discovery explicit; any opt-out is a separate owner decision.
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: ["Googlebot", "OAI-SearchBot", "Claude-SearchBot"], allow: "/" }], sitemap: `${site.url}/sitemap.xml` }
}
