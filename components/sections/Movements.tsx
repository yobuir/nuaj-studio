/**
 * MOVEMENTS — "Cut, compose, stitch." with small photo windows between
 * the words. Used on every project page (/work/[slug]). Content: content/works.json → "movements".
 */
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import styles from "./Movements.module.css";

type Props = {
  content: { kicker: string; words: { word: string; image: string; alt: string }[]; caption: string };
};

export default function Movements({ content }: Props) {
  const last = content.words.length - 1;
  return (
    <section className={styles.movements} data-header="light" aria-label="How each piece is made">
      <p className={`${styles.kicker} caps`}>{content.kicker}</p>
      <h2 className="visually-hidden">{content.words.map((w) => w.word).join(" ")}</h2>
      <div aria-hidden="true">
          <Reveal stagger className={styles.words}>
            {content.words.map((w, i) => (
              <span key={w.word} className={styles.item}>
                <span className={styles.word}>{w.word}</span>
                {i < last ? (
                  <span className={styles.pic}>
                    <Image src={w.image} alt="" fill sizes="(max-width: 767px) 30vw, 14vw" />
                  </span>
                ) : null}
              </span>
            ))}
          </Reveal>
      </div>
      <p className={styles.caption}>{content.caption}</p>
    </section>
  );
}
