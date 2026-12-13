"use client";

/**
 * HERO B — "Weave".
 * A calm ivory opening: the headline on the left; on the right a tall
 * frame where the real process photos weave in one after another
 * (Gather → Cut → Compose → Stitch → the finished piece), plus the sewn
 * label card. No WebGL, so it's light and fast on every device.
 *
 * Text + label: content/site.json → "hero". Photos: → "process".
 */
import { useEffect, useRef, useState } from "react";
import RevealText from "@/components/ui/RevealText";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import SmartLink from "@/components/ui/SmartLink";
import WeaveImage, { type WeaveHandle } from "@/components/ui/WeaveImage";
import { gsap, EASE } from "@/lib/animations/gsap";
import { onIntro, prefersReducedMotion } from "@/lib/animations/motion";
import type { HeroContent } from "@/components/sections/Hero";
import styles from "./HeroWeave.module.css";

export type Slide = { image: string; alt: string; caption: string };

const HOLD = 4200; // ms each photo stays before the next weaves in

export default function HeroWeave({ content, slides, location }: { content: HeroContent; slides: Slide[]; location: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const weaves = useRef<(WeaveHandle | null)[]>([]);
  const [active, setActive] = useState(0);

  // intro: copy fades up, first photo weaves in
  useEffect(() => {
    const root = rootRef.current!;
    const reduced = prefersReducedMotion();
    const fades = root.querySelectorAll("[data-fade]");
    return onIntro(() => {
      const first = weaves.current[0]?.timeline;
      if (reduced) {
        first?.progress(1);
        gsap.set(fades, { opacity: 1, y: 0 });
        return;
      }
      first?.restart();
      gsap.to(fades, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: EASE.arrive, delay: 0.5 });
    });
  }, []);

  // cycle the photos while the hero is on screen
  useEffect(() => {
    if (prefersReducedMotion() || slides.length < 2) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(rootRef.current!);
    let n = 0;
    const id = window.setInterval(() => {
      if (!visible || document.hidden) return;
      n = (n + 1) % slides.length;
      setActive(n);
      weaves.current[n]?.timeline?.restart();
    }, HOLD);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [slides.length]);

  return (
    <section ref={rootRef} id="top" className={styles.hero} data-header="light" aria-label="Introduction">
      <div className={styles.copy}>
        <p className={`${styles.kicker} caps`} data-fade>
          {content.kicker} — {location}
        </p>
        <RevealText as="h1" lines={content.headline} play="intro" className={styles.title} />
        <p className={styles.intro} data-fade>
          {content.intro}
        </p>
        <div className={styles.actions} data-fade>
          <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
          <SmartLink href={content.secondaryCta.href} className={styles.textLink}>
            {content.secondaryCta.label} <span aria-hidden="true">↓</span>
          </SmartLink>
        </div>
      </div>

      <figure className={styles.frame}>
        <div className={styles.stack}>
          {slides.map((s, i) => (
            <div key={s.image} className={styles.slide} style={{ zIndex: i === active ? 2 : i === (active - 1 + slides.length) % slides.length ? 1 : 0 }} aria-hidden={i !== active}>
              <WeaveImage
                ref={(h) => {
                  weaves.current[i] = h;
                }}
                src={s.image}
                alt={s.alt}
                cols={6}
                rows={8}
                width={1200}
                className={styles.weave}
              />
            </div>
          ))}
        </div>
        <figcaption className={`${styles.caption} caps`} data-fade>
          <span>
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <span className={styles.captionRule} aria-hidden="true" />
          <span>{slides[active]?.caption}</span>
        </figcaption>

        <SmartLink href={content.label.href} className={styles.label} data-cursor="view" data-cursor-label="View" data-fade>
          <Logo title="" className={styles.labelLogo} />
          <span className="caps">{content.label.eyebrow}</span>
          <strong className={styles.labelTitle}>
            {content.label.title}, {content.label.year}
          </strong>
          {content.label.lines.map((l) => (
            <span key={l} className={styles.labelLine}>
              {l}
            </span>
          ))}
        </SmartLink>
      </figure>
    </section>
  );
}
