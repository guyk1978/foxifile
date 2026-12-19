import type { MetadataRoute } from "next";
import { allTools, getCategoryUrl } from "@/config/tools";

export const dynamic = "force-static";

const baseUrl = "https://foxifile.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}${getCategoryUrl("PDF Tools")}`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${getCategoryUrl("Image Tools")}`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/converters`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/articles/`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/articles/wifi-qr-code-not-working/`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/articles/how-to-annotate-pdf/`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/articles/how-to-upscale-an-image/`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/articles/convert-heic-to-jpg/`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/articles/compress-pdf-without-uploading/`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/articles/remove-image-background-online/`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {       url: `${baseUrl}/articles/extract-pdf-pages-online/`,       lastModified: new Date("2026-12-19"),       changeFrequency: "yearly",       priority: 0.7,     },
{       url: `${baseUrl}/articles/repair-pdf-without-uploading/`,       lastModified: new Date("2026-12-19"),       changeFrequency: "yearly",       priority: 0.7,     },
    {
      url: `${baseUrl}/articles/password-generator-without-uploading/`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.7,
    },    {
      url: `${baseUrl}/articles/pick-colors-from-image-online/`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];

  const toolPages: MetadataRoute.Sitemap = allTools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...toolPages];
}