import type {MetadataRoute} from "next"
import {site, work} from "@/lib/portfolio-content"
export default function sitemap(): MetadataRoute.Sitemap {
  return [{url: `${site.url}/`}, {url: `${site.url}/fde-first-principles`}, ...work.map(item => ({url: `${site.url}/work/${item.slug}`}))]
}
