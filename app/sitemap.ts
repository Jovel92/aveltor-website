import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.aveltorgroup.com/", changeFrequency: "weekly", priority: 1 },
    { url: "https://www.aveltorgroup.com/investor-presentation", changeFrequency: "monthly", priority: 0.7 },
  ];
}
