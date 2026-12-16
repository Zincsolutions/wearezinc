import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { SiteAnalytics } from "@/components/site/analytics";
import { TwiistHcpContent } from "./content";
import { FAQ_ITEMS } from "./faq-items";
import { buildWebPageSchema, serializeSchema, textFromHtml } from "@/lib/schema";
import "@/components/site/site.css";
import "@/components/site/page-animations.css";
import "@/components/site/solutions-archetypes.css";
import "@/components/site/aeo-blocks.css";
import "@/components/site/case-study.css";

// twiist HCP case study (Dec 2026). First work page built as a real Next.js
// route instead of a Webflow capture; the layout follows the Pivot and
// Growth99 pages (hero, title + tags, galleries, narrative, related work).
// Shared styles are in components/site/case-study.css for the next ones.

const PATH = "/work/twiist-hcp";
const TITLE = "twiist HCP Case Study | Medical Device Website Design | ZINC";
const DESCRIPTION =
  "How ZINC planned and designed twiisthcp.com, the healthcare professional website for the twiist automated insulin delivery system: site structure, wireframes, and page design for desktop and mobile on Webflow Enterprise, with AEO optimization underway.";
const OG_IMAGE = "https://www.wearezinc.com/work/twiist-hcp/og.jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.wearezinc.com${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const SCHEMA = buildWebPageSchema({
  name: "twiist HCP case study",
  description: DESCRIPTION,
  path: PATH,
  faqs: FAQ_ITEMS.map((item) => ({ question: item.q, answer: textFromHtml(item.a) })),
  extra: [
    {
      "@type": "CreativeWork",
      "@id": `https://www.wearezinc.com${PATH}#work`,
      name: "twiist HCP website",
      description: DESCRIPTION,
      url: "https://www.twiisthcp.com",
      image: OG_IMAGE,
      genre: "Website design",
      about: "Healthcare professional website for the twiist automated insulin delivery (AID) system",
      creator: { "@id": "https://www.wearezinc.com/#organization" },
      sourceOrganization: { "@type": "Organization", name: "Sequel Med Tech" },
      mainEntityOfPage: { "@id": `https://www.wearezinc.com${PATH}#webpage` },
    },
  ],
});

export default function TwiistHcpCaseStudyPage() {
  return (
    <div className="site">
      <Navbar />
      <TwiistHcpContent />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(SCHEMA) }} />
      <SiteAnalytics />
    </div>
  );
}
