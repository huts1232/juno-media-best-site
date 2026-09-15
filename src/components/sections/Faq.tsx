import { Accordion } from "@/components/ui/Accordion";
import type { FaqItem } from "@/content/faq";
import { isFilled } from "@/lib/tbd";

type FaqProps = {
  content: {
    eyebrow: string;
    heading: string;
    items: readonly FaqItem[];
  };
};

/** Vragen waarvan het antwoord nog TBD is, slaan we over. */
export function Faq({ content }: FaqProps) {
  const items = content.items.flatMap((item) => (isFilled(item.answer) ? [{ ...item, answer: item.answer }] : []));

  if (items.length === 0) return null;

  return (
    <section className="faq-section" aria-labelledby="home-faq-title">
      <div className="site-container">
        <div className="faq-header">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="home-faq-title" className="faq-heading">
            {content.heading}
          </h2>
        </div>
        <Accordion className="faq-list" items={items} />
      </div>
    </section>
  );
}
