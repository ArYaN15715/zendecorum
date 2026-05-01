import { SectionWrapper } from "../ui/SectionWrapper";

export default function GuaranteeBanner() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#3D1E14" }}
    >
      <div className="max-w-3xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
        {/* Shield */}
        <div
          className="flex-shrink-0 w-24 h-24 rounded-full flex items-center justify-center text-5xl"
          style={{ backgroundColor: "#5e2e1f" }}
        >
          🛡️
        </div>

        {/* Text */}
        <div className="flex flex-col gap-3">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase"
            style={{ color: "#d4967e" }}
          >
            Our Promise
          </p>
          <h2
            className="font-serif text-2xl md:text-3xl"
            style={{ color: "#fdf8f6" }}
          >
            30-Day Money Back Guarantee
          </h2>
          <p
            className="font-sans text-sm leading-relaxed"
            style={{ color: "#d4967e", opacity: 0.9 }}
          >
            Try the Lymphatic Contour Face Brush™ for 30 days. Use it every day.
            If you don't see a visible difference in your jawline, puffiness, or
            skin glow — we'll give you a full refund, no questions asked. We
            believe in this product because our customers do.
          </p>

          {/* Trust items */}
          <div className="flex flex-wrap gap-4 mt-2 justify-center md:justify-start">
            {[
              "No Questions Asked",
              "Full Refund",
              "Within 30 Days",
              "Easy Process",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 text-xs font-sans"
                style={{ color: "#f0d5cc" }}
              >
                <span style={{ color: "#d4967e" }}>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
