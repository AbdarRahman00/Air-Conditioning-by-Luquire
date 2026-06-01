import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.acbyluquire.com";

  const routes = [
    "",
    "/about",
    "/services",
    "/services/ac-repair",
    "/services/heating",
    "/services/plumbing",
    "/services/commercial-hvac",
    "/service-areas",
    "/financing",
    "/special-offers",
    "/reviews",
    "/blog",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/blog" || route === "" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services/") ? 0.8 : 0.5,
  }));
}
