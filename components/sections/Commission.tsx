/**
 * COMMISSION CTA — one line and a button, on night indigo.
 * How a commission works is explained on /commission.
 *
 * Content: content/site.json → "commission".
 */
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import styles from "./Commission.module.css";

type Props = { content: { title: string; cta: { label: string; href: string } } };

export default function Commission({ content }: Props) {
  return (
    <section id="commission" className={styles.commission} data-header="dark" aria-label={content.cta.label}>
      <Reveal stagger className={styles.inner}>
        <h2 className={styles.title}>{content.title}</h2>
        <div>
          <Button href={content.cta.href} variant="light" size="lg">
            {content.cta.label}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
