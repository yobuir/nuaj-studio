/**
 * HOMEPAGE — sections in order. Each section lives in /components/sections
 * and takes its text/images from /content. (The footer is in app/layout.tsx.)
 *
 * To reorder sections, move the lines below. To hide one, delete its line.
 */
import site from "@/content/site.json";
import works from "@/content/works.json";
import { getProjects } from "@/lib/cms";
import { homeJsonLd } from "@/lib/seo";
import HeroSwitch, { type HeroVariant } from "@/components/sections/hero/HeroSwitch";
import Disciplines from "@/components/sections/Disciplines";
import Process from "@/components/sections/Process";
import Works from "@/components/sections/Works";
import Commission from "@/components/sections/Commission";

export default async function HomePage() {
  const projects = await getProjects();
  return (
    <>
      {/* Structured data for search engines (schema.org JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(projects)).replace(/</g, "\\u003c") }}
      />
      <HeroSwitch
        variant={(site.hero.variant as HeroVariant) || "cloth"}
        content={site.hero}
        slides={[
          ...site.process.steps.map((s) => ({ image: s.image, alt: s.alt, caption: s.title })),
          { image: site.process.finalImage, alt: site.hero.image.alt, caption: "The finished piece" },
        ]}
        patchImages={[
          site.hero.image.desktop,
          ...site.process.steps.map((s) => s.image),
          // fabric photos only (the dress collage's red/white clashes in the patchwork)
          site.disciplines.items[0].image,
          site.disciplines.items[2].image,
          site.process.finalImage,
        ]}
      />
      <Disciplines content={site.disciplines} />
      <Process content={site.process} />
      <Works content={works} items={projects} />
      <Commission content={site.commission} />
    </>
  );
}
