import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How long does shipping take within Pakistan?',
    a: 'We dispatch all orders via express courier (TCS / Leopards / M&P) within 24 hours. Estimated delivery is 2 to 4 business days for major cities like Lahore, Karachi, Islamabad, Rawalpindi, and Faisalabad.'
  },
  {
    q: 'How does Cash on Delivery (COD) work?',
    a: 'Simply select Cash on Delivery at checkout and enter your shipping address and mobile number. You pay the exact order amount in cash to the courier rider when your package arrives at your doorstep.'
  },
  {
    q: 'Are your products suitable for sensitive or acne-prone skin?',
    a: 'Yes. All Arbab formulas are intentionally free from harsh synthetic fragrances, drying alcohols, and artificial dyes. We perform dermatological sensitivity tests and prioritize barrier-replenishing botanicals like Squalane, Centella Asiatica, and Jojoba.'
  },
  {
    q: 'What is the shelf life of Arbab products?',
    a: 'Because we use cold-pressed botanical oils and natural antioxidant preservatives (Vitamin E), our products have a shelf life of 12 months unopened and 6 months after opening. Store in a cool place away from direct sunlight.'
  },
  {
    q: 'Are Arbab products safe to use during pregnancy?',
    a: 'All our current formulas (Soft Reset Cleanser, Daily Veil Moisture Cream, Calm No. 01 Facial Oil) are formulated without synthetic retinoids or high-dose salicylic acid, making them gentle and suitable during pregnancy and nursing. We always recommend patch testing first.'
  }
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[hsl(var(--background))] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="eyebrow flex items-center justify-center gap-1.5">
            <HelpCircle size={14} className="text-[hsl(var(--primary))]" /> Questions & Answers
          </p>
          <h2 className="mt-3 font-display text-4xl italic text-[hsl(var(--accent))] sm:text-5xl">
            Everything you need to know.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left font-display text-xl italic text-[hsl(var(--accent))]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))]'}`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[hsl(var(--border))] px-5 pb-5 pt-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
