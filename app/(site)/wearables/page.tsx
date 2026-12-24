/** /wearables — sign-up teaser until the pieces are ready. Content: content/wearables.json */
import type { Metadata } from "next";
import w from "@/content/wearables.json";
import site from "@/content/site.json";
import Button from "@/components/ui/Button";
import styles from "./wearables.module.css";

export const metadata: Metadata = {
  title: w.seo.title,
  description: w.seo.description,
  alternates: { canonical: "/wearables" },
  openGraph: {
    url: "/wearables",
    title: `${w.seo.title} — ${site.brand.name}`,
    description: w.seo.description,
    images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: site.seo.ogImageAlt }],
  },
};

export default function WearablesPage() {
  return (
    <section id="top" className={styles.notify} data-header="dark" aria-label={w.notify.title}>
      <h1>{w.notify.title}</h1>
      <p>{w.notify.text}</p>
      <Button href={w.notify.href} variant="light" size="lg">
        {w.notify.button}
      </Button>
    </section>
  );
}
