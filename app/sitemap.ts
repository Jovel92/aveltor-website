import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.aveltorgroup.com/", changeFrequency: "weekly", priority: 1 },
    { url: "https://www.aveltorgroup.com/investor-presentation", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/fix-and-flip", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/rental-properties", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/our-approach", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/blog/how-we-evaluate-a-real-estate-investment-opportunity", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/blog/renovation-strategy-fix-and-flip", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.aveltorgroup.com/blog/what-we-look-for-in-south-florida-real-estate-markets", changeFrequency: "monthly", priority: 0.7 },
  ];
}
