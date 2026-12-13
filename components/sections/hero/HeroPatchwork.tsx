"use client";

/**
 * HERO C — "Patchwork".
 * The opening is a patchwork tapestry — like NUAJ's first work, pieced
 * together from many fabrics. On load the patches fly in and are stitched
 * into place; the headline sits on a stitched ivory patch in the middle.
 * Patches lift a little under the cursor and drift apart as you scroll.
 *
 * Text: content/site.json → "hero". Fabric photos: any images passed in
 * (process steps, disciplines, hero photo…).
 */
import { useEffect, useRef } from "react";
import RevealText from "@/components/ui/RevealText";
import Button from "@/components/ui/Button";
import SmartLink from "@/components/ui/SmartLink";
import { gsap, ScrollTrigger, EASE } from "@/lib/animations/gsap";
import { isTouchDevice, onIntro, prefersReducedMotion } from "@/lib/animations/motion";
import type { HeroContent } from "@/components/sections/Hero";
import styles from "./HeroPatchwork.module.css";

/** Optimised (AVIF/WebP) file from Next's image service, for CSS backgrounds. */
const opt = (src: string, w = 828) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=72`;

// how each patch crops its photo — gives every piece its own character
const CROPS = ["30% 20%", "70% 60%", "50% 80%", "20% 50%", "80% 30%", "40% 40%", "60% 10%", "10% 90%"];
const SCALES = [180, 240, 160, 300, 200, 260, 220, 190];
const TILTS = [-1.2, 0.8, 0, 1.4, -0.6, 0.4, -1, 0.9];

export default function HeroPatchwork({ content, images, location }: { content: HeroContent; images: string[]; location: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const PATCHES = 16; // + the text patch → fills 6×4 (desktop) / 3×6 (phones)

  useEffect(() => {
    const root = rootRef.current!;
    const patches = Array.from(root.querySelectorAll<HTMLElement>("[data-patch]"));
    const center = root.querySelector<HTMLElement>("[data-center]")!;
    const fades = root.querySelectorAll("[data-fade]");
    const reduced = prefersReducedMotion();

    // where each patch sits relative to the middle of the screen (for scatter/scroll)
    const vectors = () => {
      const r = root.getBoundingClientRect();
      const cx = r.width / 2;
      const cy = r.height / 2;
      return patches.map((p) => {
        const b = p.getBoundingClientRect();
        return { x: (b.left - r.left + b.width / 2 - cx) / cx, y: (b.top - r.top + b.height / 2 - cy) / cy };
      });
    };

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([...patches, center], { opacity: 1 });
        gsap.set(fades, { opacity: 1, y: 0 });
        root.style.setProperty("--stitch", "1");
        return;
      }
      const v = vectors();
      gsap.set(patches, { opacity: 0, x: (i) => v[i].x * 260, y: (i) => v[i].y * 200, rotate: (i) => (i % 2 ? 14 : -12) });
      gsap.set(center, { opacity: 0, scale: 0.92 });

      const off = onIntro(() => {
        gsap
          .timeline()
          // patches arrive from the edges, the closest first
          .to(patches, { opacity: 1, x: 0, y: 0, rotate: (i) => TILTS[i % TILTS.length], duration: 1.4, ease: EASE.arrive, stagger: { each: 0.045, from: "center", grid: "auto" } }, 0)
          .to(center, { opacity: 1, scale: 1, duration: 1.1, ease: EASE.arrive }, 0.35)
          // then the seams are sewn
          .fromTo(root, { "--stitch": 0 }, { "--stitch": 1, duration: 1.2, ease: "power2.inOut" }, 0.9)
          .to(fades, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: EASE.arrive }, 0.8);
      });

      // scrolling away: the patchwork loosens and drifts apart
      let vv = v; // measured once, re-measured only when the layout changes
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onRefresh: () => (vv = vectors()),
        onUpdate: (self) => {
          const k = self.progress;
          patches.forEach((p, i) => gsap.set(p, { xPercent: vv[i].x * 40 * k, yPercent: vv[i].y * 40 * k }));
          gsap.set(center, { yPercent: -10 * k, opacity: 1 - k * 0.8 });
        },
      });
      return off;
    }, root);

    // patches lift under the hand
    let onMove: ((e: PointerEvent) => void) | null = null;
    if (!reduced && !isTouchDevice()) {
      onMove = (e: PointerEvent) => {
        for (const p of patches) {
          const b = p.getBoundingClientRect();
          const dx = e.clientX - (b.left + b.width / 2);
          const dy = e.clientY - (b.top + b.height / 2);
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / 260);
          p.style.setProperty("--lift", near.toFixed(3));
        }
      };
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      ctx.revert();
      if (onMove) window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={rootRef} id="top" className={styles.hero} data-header="dark" aria-label="Introduction">
      <div className={styles.grid}>
        <div className={styles.center} data-center>
          <p className={`${styles.kicker} caps`} data-fade>
            {content.kicker} — {location}
          </p>
          <RevealText as="h1" lines={content.headline} play="intro" className={styles.title} />
          <div className={styles.actions} data-fade>
            <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
            <SmartLink href={content.secondaryCta.href} className={styles.textLink}>
              {content.secondaryCta.label} <span aria-hidden="true">↓</span>
            </SmartLink>
          </div>
        </div>

        {Array.from({ length: PATCHES }, (_, i) => (
          <div
            key={i}
            className={styles.patch}
            data-patch
            aria-hidden="true"
            style={
              {
                backgroundImage: `url(${opt(images[i % images.length])})`,
                backgroundPosition: CROPS[i % CROPS.length],
                backgroundSize: `${SCALES[i % SCALES.length]}%`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <p className={`${styles.intro} caps`} data-fade>
        {content.intro}
      </p>
    </section>
  );
}
