import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";
import { getAllPosts, isContentConfigured } from "@/lib/content";

const SITE = "https://www.wearezinc.com";
const COMPONENT_LAST_MODIFIED: Record<string, string> = {
  index: "2026-10-15",
  "solutions/automation-workflows": "2026-10-15",
  "solutions/ecommerce-acceleration": "2026-10-20",
  "solutions/website-design-development": "2026-10-15",
};
// Component routes that have no static twin in the manifest.
const COMPONENT_ROUTES: Record<string, string> = {
  "solutions/ai-dispatch": "2026-10-15",
  "solutions/ai-native-websites": "2026-10-15",
  "solutions/ai-website-migration": "2026-10-15",
  "solutions/enterprise-websites": "2026-09-21",
  "solutions/wordpress-ai-website-migration": "2026-09-20",
  "solutions/webflow-ai-website-migration": "2026-10-15",
  "solutions/wix-ai-website-migration": "2026-10-15",
  "solutions/squarespace-ai-website-migration": "2026-10-15",
  "solutions/hubspot-cms-ai-website-migration": "2026-10-15",
  "solutions/framer-ai-website-migration": "2026-10-15",
  "solutions/ai-built-website-cleanup": "2026-10-15",
  "solutions/ai-shopping-readiness": "2026-10-20",
  "work/twiist-hcp": "2026-12-15",
  "migration-planner": "2026-10-15",
  "free-website-assessment": "2026-10-15",
  glossary: "2026-10-15",
  compare: "2026-10-15",
  "compare/dispatch-vs-diy-ai-website-workflow": "2026-10-15",
  "compare/ai-agent-vs-headless-cms": "2026-10-15",
};

export const revalidate = 3600;

function normalizeLastModified(value?: string | null) {
  if (!value) return undefined;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const manifest: { pages: string[] } = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "public/_wf/manifest.json"), "utf8")
  );

  const staticEntries: MetadataRoute.Sitemap = manifest.pages.map((p) => {
    const html = fs.readFileSync(
      path.join(process.cwd(), "public/_wf", `${p}.html`),
      "utf8"
    );
    const capturedDate = html.match(/Last Published: ([^-]+?) -->/)?.[1]?.trim();

    return {
      url: p === "index" ? SITE : `${SITE}/${p}`,
      lastModified: normalizeLastModified(
        COMPONENT_LAST_MODIFIED[p] || capturedDate
      ),
      changeFrequency: "monthly",
      priority: p === "index" ? 1 : 0.7,
    };
  });

  const componentEntries: MetadataRoute.Sitemap = Object.entries(COMPONENT_ROUTES).map(
    ([p, date]) => ({
      url: `${SITE}/${p}`,
      lastModified: normalizeLastModified(date),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const baseEntries: MetadataRoute.Sitemap = [
    ...staticEntries,
    ...componentEntries,
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.8 },
  ];

  // Keep local and CI builds reproducible without copying production secrets.
  // Production always has these variables and therefore emits post URLs too.
  if (!isContentConfigured()) return baseEntries;

  const posts = await getAllPosts();
  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/post/${p.slug}`,
    lastModified: normalizeLastModified(p.updated_at || p.publish_date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...baseEntries,
    ...postEntries,
  ];
}
