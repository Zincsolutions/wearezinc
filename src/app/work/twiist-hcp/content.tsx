// twiist HCP case study. Media-led: the designs carry the page and the copy
// stays short. All screens are exported from the approved final designs.
// Deliberately left out: performance numbers (none approved yet) and the
// twiist brand guidelines (marked internal-only by the client).
import type { CSSProperties } from "react";
import { FaqItems } from "@/components/site/faq";
import { InShort } from "@/components/site/in-short";
import { FAQ_ITEMS } from "./faq-items";

const IMG = "/work/twiist-hcp";

const TAGS = ["Content Audit", "Site Structure", "Wireframes", "Website Design", "Webflow Enterprise", "AEO"];

const FACTS = [
  { label: "Client", value: "Sequel Med Tech" },
  { label: "Product", value: "twiist AID System" },
  { label: "Audience", value: "Endocrinologists, diabetes educators, practice teams" },
  { label: "Platform", value: "Webflow Enterprise" },
];

// The navigation as designed: four questions, each with its own door.
const STRUCTURE = [
  { name: "Product", job: "What is it, and what does it work with?", pages: ["twiist AID System", "Compatible CGMs", "twiist Loop Algorithm", "iiSure Technology", "Tidepool+ Data Platform"] },
  { name: "Education & Resources", job: "What does the evidence say?", pages: ["Clinical data", "Education", "Webinars", "Interactive tools", "Press releases"] },
  { name: "Prescribing", job: "How do I start a patient?", pages: ["Prescribing twiist", "Getting patients started"] },
  { name: "Support", job: "Who do I ask?", pages: ["FAQs", "Connect with a rep", "Contact us"] },
];

const SCOPE = [
  { title: "Audit and structure", text: "A full audit of the existing site’s content, then a new sitemap that sorts every page by what a clinician is trying to do." },
  { title: "Wireframes", text: "Every key page worked out in grayscale first, so structure and content were agreed before any visual design." },
  { title: "Page design", text: "Twelve page designs for desktop, with mobile versions, mega menus, and interactive states, inside the twiist brand." },
  { title: "A system, not just pages", text: "Shared sections for heroes, evidence, steps, FAQs, and safety information, so new pages come together quickly on Webflow Enterprise." },
];

const RELATED = [
  { href: "/work/pivot", img: "/wf/6961a6cf1b8df5209169e25d_img-work-pivot-main.webp", alt: "Pivot brand mark beside the Pivot breath sensor and mobile app", title: "Pivot", text: "Health technology company partnered with ZINC on brand strategy and a conversion-focused website.", tags: ["Brand Strategy", "Website Design", "Webflow"] },
  { href: "/work/growth99", img: "/wf/69652339769dc23c97513bf3_img-work-growth99-main.jpg", alt: "Growth99 website design shown on a laptop", title: "Growth99", text: "Practice-growth platform partnered with ZINC on a scalable website and a custom brand image library.", tags: ["Website Design", "AI Image Library", "Webflow"] },
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Browser({ src, alt, eager, className = "" }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <div className={`cs-browser ${className}`}>
      <div className="cs-browser_bar" aria-hidden="true"><span /><span /><span /></div>
      <div className="cs-browser_view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={1480} height={3000} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    </div>
  );
}

function Phone({ src, alt, eager, className = "" }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <div className={`cs-phone ${className}`}>
      <div className="cs-phone_view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={780} height={3588} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    </div>
  );
}

export function TwiistHcpContent() {
  return (
    <main className="main-wrapper cs-page">
      {/* Hero: the homepage on desktop and mobile, on twiist's HCP teal */}
      <header className="cs-hero" data-no-reveal="">
        <div className="cs-hero_stage">
          <Browser src={`${IMG}/home.webp`} alt="twiist HCP homepage design: “Looks and works like no other AID system. That’s the twiist.”" eager className="cs-hero_browser" />
          <Phone src={`${IMG}/m-home.webp`} alt="twiist HCP homepage design on a phone" eager className="cs-hero_phone" />
        </div>
      </header>

      {/* Title, tags, intro */}
      <section className="cs-intro">
        <div className="padding-global"><div className="container-large">
          <div className="cs-intro_grid">
            <div>
              <div className="text-style-tagline cs-tagline">&gt; Case study &lt;</div>
              <h1 className="heading-style-h1 cs-title">twiist HCP</h1>
              <p className="cs-kicker">A website for the people who prescribe</p>
              <ul role="list" className="cs-tags">
                {TAGS.map((t) => <li key={t} className="cs-tag">{t}</li>)}
              </ul>
            </div>
            <div className="cs-intro_text fade-up">
              <p>twiist is an automated insulin delivery system from Sequel Med Tech. Before a patient can use it, a clinician has to understand it, trust the data behind it, and know how to prescribe it.</p>
              <p>Sequel’s team asked ZINC to make that path easy. We rebuilt the structure of twiisthcp.com around the questions healthcare professionals ask, then designed every page so the answers are quick to find and hard to misread.</p>
              <a href="https://www.twiisthcp.com" target="_blank" rel="noopener" className="button is-link is-icon cs-live"><span>Visit twiisthcp.com</span><Arrow /></a>
            </div>
          </div>
          <dl className="cs-facts">
            {FACTS.map((f) => (
              <div key={f.label} className="cs-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div></div>
      </section>

      <InShort>
        <p><strong>ZINC planned and designed twiisthcp.com, the healthcare professional website for the twiist automated insulin delivery system.</strong> The work covered a content audit, a new site structure, wireframes, and page designs for desktop and mobile, built on Webflow Enterprise.</p>
        <p>The site gives clinicians four clear paths: the product, the evidence and education behind it, prescribing, and support. ZINC is now implementing answer engine optimization (AEO) strategies so those answers also surface in AI search.</p>
      </InShort>

      {/* Gallery 1: structure first, then the designed pages */}
      <section className="cs-gallery" aria-label="Page designs and wireframes">
        <div className="padding-global"><div className="container-large">
          <div className="cs-grid">
            <div className="cs-tile cs-tile--wide cs-tile--fan" data-reveal="">
              <Browser src={`${IMG}/iisure.webp`} alt="iiSure Technology page design" />
              <Browser src={`${IMG}/home.webp`} alt="twiist HCP homepage design" className="is-raised" />
              <Browser src={`${IMG}/clinical.webp`} alt="Clinical data page design titled “Powerful Evidence”" />
            </div>
            <figure className="cs-tile cs-tile--half cs-tile--pair" data-reveal="">
              <div className="cs-pair">
                <div className="cs-pair_wire"><span className="cs-pair_label">Wireframe</span><Browser src={`${IMG}/wire-home.webp`} alt="Wireframe of the twiist HCP homepage" /></div>
                <div className="cs-pair_final"><span className="cs-pair_label is-final">Final design</span><Browser src={`${IMG}/home.webp`} alt="Final twiist HCP homepage design" /></div>
              </div>
              <figcaption>Homepage. Structure and content agreed first, then designed.</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half cs-tile--pair" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <div className="cs-pair">
                <div className="cs-pair_wire"><span className="cs-pair_label">Wireframe</span><Browser src={`${IMG}/wire-clinical.webp`} alt="Wireframe of the clinical data page" /></div>
                <div className="cs-pair_final"><span className="cs-pair_label is-final">Final design</span><Browser src={`${IMG}/clinical.webp`} alt="Final clinical data page design titled “Powerful Evidence”" /></div>
              </div>
              <figcaption>Clinical data. The evidence laid out before the visual design.</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half cs-tile--tint" data-reveal="">
              <div className="cs-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}/menu-product.webp`} alt="Product mega menu design listing the twiist AID System, compatible CGMs, Loop Algorithm, iiSure Technology, and Tidepool Data Platform" width={1094} height={550} loading="lazy" decoding="async" />
              </div>
              <figcaption>Mega menus that name each destination plainly.</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half cs-tile--tint" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <div className="cs-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}/tab-advanced.webp`} alt="Tabbed section design with three benefits: simplified access, greater personalized control, and advanced technology" width={1564} height={1030} loading="lazy" decoding="async" />
              </div>
              <figcaption>Three benefits, one tabbed section.</figcaption>
            </figure>
          </div>
        </div></div>
      </section>

      {/* Narrative 1 */}
      <section className="cs-story">
        <div className="padding-global"><div className="container-large">
          <div className="cs-story_grid">
            <h2 className="heading-style-h3" data-reveal="">Clinical depth, easy to scan</h2>
            <div className="cs-story_text" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <p>A clinician rarely reads a device website top to bottom. They arrive between patients with one question: does it work with this CGM, what does the data say, how do I start someone on it.</p>
              <p>So we began with structure. An audit of the existing site showed where answers were buried or duplicated. The new sitemap sorts every page by the job it does, and the wireframes settled what each page had to say before a single color was chosen.</p>
              <p>The visual design then does the quiet work: study results set as large numbers, three-step flows for getting started, references and safety information given a consistent home on every page.</p>
            </div>
          </div>
        </div></div>
      </section>

      {/* Site structure, drawn in HTML */}
      <section className="cs-structure" aria-labelledby="cs-structure-heading">
        <div className="padding-global"><div className="container-large">
          <div className="cs-structure_head" data-reveal="">
            <div className="text-style-tagline cs-tagline">&gt; Site structure &lt;</div>
            <h2 id="cs-structure-heading" className="heading-style-h2">Four questions, four doors</h2>
            <p className="text-size-medium">Each section of the navigation answers one question a healthcare professional brings to the site. Referring a patient stays one click away on every page.</p>
          </div>
          <ol role="list" className="cs-structure_grid">
            {STRUCTURE.map((s, i) => (
              <li key={s.name} className="cs-door" data-reveal="" style={{ "--i": i } as CSSProperties}>
                <div className="cs-door_num">0{i + 1}</div>
                <h3 className="cs-door_name">{s.name}</h3>
                <p className="cs-door_job">{s.job}</p>
                <ul role="list" className="cs-door_pages">
                  {s.pages.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="cs-structure_cta" data-reveal=""><span className="cs-pill">Refer a Patient</span><span>The one action that follows the reader through the whole site.</span></div>
        </div></div>
      </section>

      {/* Gallery 2: mobile and deeper pages */}
      <section className="cs-gallery" aria-label="Mobile and product page designs">
        <div className="padding-global"><div className="container-large">
          <div className="cs-grid">
            <div className="cs-tile cs-tile--wide cs-tile--phones" data-reveal="">
              <Phone src={`${IMG}/m-prescribing.webp`} alt="Prescribing page design on a phone: “Easy prescribing and onboarding checklist”" />
              <Phone src={`${IMG}/m-home.webp`} alt="twiist HCP homepage design on a phone" className="is-raised" />
              <Phone src={`${IMG}/m-clinical.webp`} alt="Clinical data page design on a phone" />
            </div>
            <figure className="cs-tile cs-tile--half" data-reveal="">
              <Browser src={`${IMG}/loop.webp`} alt="twiist Loop Algorithm page design" />
              <figcaption>Loop Algorithm</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <Browser src={`${IMG}/tidepool.webp`} alt="Tidepool+ Data Platform page design" />
              <figcaption>Tidepool+ Data Platform</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half" data-reveal="">
              <Browser src={`${IMG}/cgm.webp`} alt="Compatible CGMs page design titled “Flexibility and choice starts now”" />
              <figcaption>Compatible CGMs</figcaption>
            </figure>
            <figure className="cs-tile cs-tile--half" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <Browser src={`${IMG}/resources.webp`} alt="Learning and Resources page design" />
              <figcaption>Learning &amp; Resources</figcaption>
            </figure>
          </div>
        </div></div>
      </section>

      {/* What we did */}
      <section className="cs-story cs-story--scope">
        <div className="padding-global"><div className="container-large">
          <div className="cs-story_grid">
            <div data-reveal="">
              <h2 className="heading-style-h3">Built to keep growing</h2>
              <p className="cs-story_aside">Medical device sites never sit still. New data, new integrations, and new education material arrive all the time, so the design had to make additions easy.</p>
            </div>
            <ul role="list" className="cs-scope">
              {SCOPE.map((s, i) => (
                <li key={s.title} className="cs-scope_item" data-reveal="" style={{ "--i": i } as CSSProperties}>
                  <h3 className="cs-scope_title">{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div></div>
      </section>

      {/* Ongoing: AEO */}
      <section className="cs-story cs-story--aeo">
        <div className="padding-global"><div className="container-large">
          <div className="cs-story_grid">
            <div data-reveal="">
              <div className="text-style-tagline cs-tagline">&gt; In progress &lt;</div>
              <h2 className="heading-style-h3">Next: found in AI answers</h2>
            </div>
            <div className="cs-story_text" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              <p>Clinicians now ask AI assistants the same questions they bring to the site. So the work continues past launch: ZINC is implementing answer engine optimization (AEO) strategies across twiisthcp.com.</p>
              <p>That means direct, well-structured answers on each page, structured data that tells machines what every page covers, and ongoing monitoring of how AI platforms describe twiist. Webflow Enterprise gives the team the governance and performance to keep making those changes at scale.</p>
            </div>
          </div>
        </div></div>
      </section>

      {/* FAQ */}
      <section className="section_on_brand_aeo_sprint-7 color-scheme-1">
        <div className="padding-global"><div className="container-large"><div className="padding-section-large">
          <div className="faq2_component">
            <div className="margin-bottom margin-xxlarge"><div className="max-width-large">
              <div className="margin-bottom margin-small"><h2 className="heading-style-h2">FAQs</h2></div>
              <p className="text-size-medium">Questions we hear about this project and about designing for healthcare professionals.</p>
            </div></div>
            <div className="faq2_list"><FaqItems items={FAQ_ITEMS} /></div>
          </div>
        </div></div></div>
      </section>

      {/* More work */}
      <section className="cs-related" aria-labelledby="cs-related-heading">
        <div className="padding-global"><div className="container-large">
          <div className="cs-related_head" data-reveal="">
            <div className="text-style-tagline cs-tagline">&gt; More work &lt;</div>
            <h2 id="cs-related-heading" className="heading-style-h2">More Work, More Impact</h2>
          </div>
          <div className="cs-related_grid">
            {RELATED.map((r, i) => (
              <a key={r.href} href={r.href} className="cs-related_item" data-reveal="" style={{ "--i": i } as CSSProperties}>
                <div className="cs-related_image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt={r.alt} loading="lazy" decoding="async" />
                </div>
                <h3 className="heading-style-h5">{r.title}</h3>
                <p>{r.text}</p>
                <ul role="list" className="cs-tags">{r.tags.map((t) => <li key={t} className="cs-tag">{t}</li>)}</ul>
                <span className="button is-link is-icon"><span>View project</span><Arrow /></span>
              </a>
            ))}
          </div>
          <div className="cs-related_all"><a href="/work" className="button is-secondary is-small">View all</a></div>
        </div></div>
      </section>

      {/* CTA */}
      <section className="cs-cta">
        <div className="padding-global"><div className="container-large">
          <div className="cs-cta_inner" data-reveal="">
            <div>
              <h2 className="heading-style-h2">Does your site have a lot to explain?</h2>
              <p className="text-size-medium">Complex products need clear websites. Tell us what yours has to do and we’ll show you how we’d structure it.</p>
            </div>
            <div className="cs-cta_buttons">
              <a href="/contact-us" className="button w-button">Start a Project &gt;</a>
              <a href="/free-website-assessment" className="button is-secondary w-button">Free Website Assessment</a>
            </div>
          </div>
        </div></div>
      </section>
    </main>
  );
}
