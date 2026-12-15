import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/mission-control", "/checkout/success"],
    },
    sitemap: "https://hmu.ai/sitemap.xml",
  };
}
