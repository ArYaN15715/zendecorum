import { SectionWrapper } from "../ui/SectionWrapper";

const BENEFITS = [
  {
    imgLabel: "BENEFIT IMAGE — SCULPT",
    icon: "◈",
    title: "Sculpts Your Jawline",
    description:
      "Targeted strokes tighten and define the jaw, creating a more structured, lifted appearance without injectables.",
  },
  {
    imgLabel: "BENEFIT IMAGE — DEPUFF",
    icon: "◉",
    title: "De-Puffs Instantly",
    description:
      "Stimulates lymphatic drainage to flush out fluid retention — wake up to a slimmer, refreshed face every morning.",
  },
  {
    imgLabel: "BENEFIT IMAGE — DRAIN",
    icon: "✦",
    title: "Reduces Dark Circles",
    description:
      "Gentle under-eye massage improves micro-circulation, naturally lightening dark circles over time.",
  },
  {
    imgLabel: "BENEFIT IMAGE — GLOW",
    icon: "◇",
    title: "Brightens & Evens Tone",
    description:
      "Boosted blood flow delivers oxygen to skin cells, giving you that post-facial glow consistently.",
  },
  {
    imgLabel: "BENEFIT IMAGE — ANTI-AGE",
    icon: "○",
    title: "Firms & Lifts Skin",
    description:
      "Regular use stimulates collagen production and firms loose skin — a natural, non-invasive lift that builds with every session.",
  },
  {
    imgLabel: "BENEFIT IMAGE — FIRMING",
    icon: "△",
    title: "Zero Chemicals",
    description:
      "A completely natural mechanical approach — no harsh acids, no retinol irritation, safe for all Indian skin types and tones.",
  },
];

export default function BenefitsGrid() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#F2E8E1" }}
    >
      <div className="max-w-5xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            What It Does
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            6 Reasons Indian Women
            <br className="hidden md:block" /> Are Obsessed
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              data-ocid={`benefits.item.${i + 1}`}
              className="flex flex-col gap-0 rounded-2xl overflow-hidden hover-lift"
              style={{
                backgroundColor: "#fdf8f6",
                boxShadow: "0 2px 12px rgba(61,30,20,0.07)",
              }}
            >
              {/* Image placeholder at top of card */}
              <div
                className="w-full flex items-center justify-center"
                style={{
                  backgroundColor: "#F2E8E1",
                  border: "none",
                  aspectRatio: "4/3",
                }}
              >
                <span
                  className="font-serif italic text-xs text-center px-4"
                  style={{ color: "#7A3E2E" }}
                >
                  [{b.imgLabel}]
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-col gap-3 p-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-serif text-xl"
                  style={{ backgroundColor: "#e8d5c9", color: "#7A3E2E" }}
                >
                  {b.icon}
                </div>
                <h3
                  className="font-serif text-lg font-semibold leading-snug"
                  style={{ color: "#3D1E14" }}
                >
                  {b.title}
                </h3>
                <p
                  className="font-sans text-sm leading-relaxed"
                  style={{ color: "#A0614F" }}
                >
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
