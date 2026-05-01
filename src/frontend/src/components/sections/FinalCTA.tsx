import { SectionWrapper } from "../ui/SectionWrapper";

const TRUST_BADGES = [
  { icon: "🌿", text: "100% Natural" },
  { icon: "✓", text: "Derm Approved" },
  { icon: "🛡️", text: "30-Day Guarantee" },
  { icon: "🚚", text: "Free Shipping" },
];

export default function FinalCTA() {
  return (
    <SectionWrapper
      className="w-full py-16 md:py-24"
      style={{ backgroundColor: "#fdf8f6" }}
    >
      <div className="max-w-xl mx-auto px-6 flex flex-col items-center text-center gap-6">
        {/* Label */}
        <p
          className="text-xs font-sans font-medium tracking-[0.25em] uppercase"
          style={{ color: "#A0614F" }}
        >
          Limited Stock Available
        </p>

        {/* Product name */}
        <div>
          <p
            className="font-sans text-xs tracking-widest uppercase mb-1"
            style={{ color: "#A0614F" }}
          >
            Zendecorum
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            Lymphatic Contour
            <br />
            <em>Face Brush™</em>
          </h2>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg
                key={i}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#7A3E2E"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-sans" style={{ color: "#A0614F" }}>
            4.9 · 2,847 reviews
          </span>
        </div>

        {/* Divider */}
        <div className="w-12 h-px" style={{ backgroundColor: "#d4967e" }} />

        {/* Shopify form */}
        <div
          className="shopify-product-form w-full"
          data-ocid="final_cta.shopify_form"
        />

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          {TRUST_BADGES.map((b) => (
            <div
              key={b.text}
              className="flex items-center gap-1.5 text-xs font-sans"
              style={{ color: "#A0614F" }}
            >
              <span>{b.icon}</span>
              <span>{b.text}</span>
            </div>
          ))}
        </div>

        {/* Urgency note */}
        <p
          className="font-sans text-xs text-center"
          style={{ color: "#d4967e" }}
        >
          ⚡ Only 23 units left at this price — order now to avoid
          disappointment
        </p>
      </div>
    </SectionWrapper>
  );
}
