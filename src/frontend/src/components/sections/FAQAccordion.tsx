import { useState } from "react";
import { SectionWrapper } from "../ui/SectionWrapper";

const FAQS = [
  {
    q: "How often should I use the Lymphatic Contour Face Brush?",
    a: "For best results, use it daily — ideally every morning for 5–7 minutes before applying your serum. Your skin will start showing visible results within 10–14 days of consistent use. Many users do both a morning and evening session once they see how good their skin feels.",
  },
  {
    q: "Is it suitable for all Indian skin types?",
    a: "Yes, absolutely. The brush was specifically developed with Indian skin in mind — taking into account our higher melanin levels, tendency toward hyperpigmentation, and the unique way our skin responds to lymphatic stimulation. It's safe for dry, oily, combination, and sensitive skin types.",
  },
  {
    q: "Can I use it with my current skincare products?",
    a: "Yes, and it actually makes them work better. Use the brush on clean skin before your serum or moisturiser — the lymphatic drainage it triggers opens microcirculation channels so your active ingredients penetrate deeper and absorb faster. Your vitamin C or niacinamide will visibly perform better.",
  },
  {
    q: "How long before I see results?",
    a: "Most customers notice their face looking less puffy within the first 2–3 uses. More significant results — defined jawline, brighter skin, reduced dark circles — typically appear by day 10–14 with daily use. Lasting structural changes to facial contour are seen by week 4.",
  },
  {
    q: "How do I clean and maintain it?",
    a: "Rinse the bristles under warm water after each use and let it air dry. Once a week, give it a deeper clean with a drop of gentle facial cleanser. The bristles are designed to retain their shape for 6–9 months with daily use before a replacement is recommended.",
  },
  {
    q: "Do you offer a money-back guarantee?",
    a: "Yes. We offer a full 30-day money-back guarantee, no questions asked. If you use the brush consistently for 30 days and don't see visible results, we will refund you completely. We're that confident in what this product does for Indian skin.",
  },
];

function FAQItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-ocid={`faq.item.${idx}`}
      className="border-b"
      style={{ borderColor: "#e8d5c9" }}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 focus:outline-none focus-visible:ring-2 transition-smooth"
        style={{ color: "#3D1E14" }}
        aria-expanded={open}
      >
        {/* Left: checkmark circle */}
        <span
          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border"
          style={{
            backgroundColor: "#F2E8E1",
            borderColor: "#7A3E2E",
            color: "#7A3E2E",
          }}
          aria-hidden="true"
        >
          ✓
        </span>

        {/* Middle: question text */}
        <span className="flex-1 font-serif text-base md:text-lg font-medium">
          {q}
        </span>

        {/* Right: toggle */}
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-transform duration-300"
          style={{
            backgroundColor: open ? "#7A3E2E" : "#e8d5c9",
            color: open ? "#fdf8f6" : "#7A3E2E",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-500"
        style={{ maxHeight: open ? "400px" : "0px" }}
      >
        <p
          className="font-sans text-sm leading-relaxed pb-5 pl-10 pr-10"
          style={{ color: "#A0614F" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQAccordion() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#F2E8E1" }}
    >
      <div className="max-w-2xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            Got Questions?
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            Frequently Asked
          </h2>
        </div>

        {/* Accordion */}
        <div>
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} idx={i + 1} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
