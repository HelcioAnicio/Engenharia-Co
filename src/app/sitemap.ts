import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/sobre",
    "/areas-de-atuacao",
    "/segmentos",
    "/projetos",
    "/processo",
    "/blog",
    "/contato",
    "/trabalhe-conosco",
    "/politica-de-privacidade",
    "/termos-de-uso",
  ];

  const serviceRoutes = SERVICES.map((service) => `/areas-de-atuacao/${service.slug}`);
  const projectRoutes = PROJECTS.map((project) => `/projetos/${project.slug}`);
  const blogRoutes = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  const allRoutes = [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];

  return allRoutes.map((route) => ({
    url: `${site.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
