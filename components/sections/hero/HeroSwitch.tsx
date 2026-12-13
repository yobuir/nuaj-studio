"use client";

/**
 * HeroSwitch — shows the hero design chosen in the editor
 * (Site settings & homepage → Homepage — hero → Hero design).
 *
 * Preview any design without saving: add ?hero=cloth | weave | patchwork
 * to the homepage URL. A small switcher bar then appears at the bottom.
 */
import { useEffect, useState } from "react";
import Hero, { type HeroContent } from "@/components/sections/Hero";
import HeroWeave, { type Slide } from "./HeroWeave";
import HeroPatchwork from "./HeroPatchwork";
import styles from "./HeroSwitch.module.css";

export type HeroVariant = "cloth" | "weave" | "patchwork";
const VARIANTS: { id: HeroVariant; label: string }[] = [
  { id: "cloth", label: "A · Cloth" },
  { id: "weave", label: "B · Weave" },
  { id: "patchwork", label: "C · Patchwork" },
];

type Props = {
  variant: HeroVariant;
  content: HeroContent;
  location: string;
  slides: Slide[];
  patchImages: string[];
};

export default function HeroSwitch({ variant, content, location, slides, patchImages }: Props) {
  const [shown, setShown] = useState<HeroVariant>(variant);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("hero") as HeroVariant | null;
    if (q && VARIANTS.some((v) => v.id === q)) {
      setShown(q);
      setPreview(true);
    }
  }, []);

  return (
    <>
      {shown === "weave" ? (
        <HeroWeave content={content} slides={slides} location={location} />
      ) : shown === "patchwork" ? (
        <HeroPatchwork content={content} images={patchImages} location={location} />
      ) : (
        <Hero content={content} location={location} />
      )}

      {preview ? (
        <nav className={styles.bar} aria-label="Preview hero designs">
          <span className="caps">Hero preview</span>
          {VARIANTS.map((v) => (
            // full reload on purpose: each design sets up its own animations from scratch
            <a key={v.id} href={`/?hero=${v.id}`} aria-current={v.id === shown ? "page" : undefined}>
              {v.label}
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
}
