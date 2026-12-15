import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="relative py-24 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="duvidas-title"
          eyebrow="Dúvidas frequentes"
          title="Antes de comprar, tire suas dúvidas."
          description="Não encontrou o que procurava? Chame a gente no WhatsApp."
        />
        <Reveal delay={0.1}>
          <FaqAccordion faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
