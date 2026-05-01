import { SectionWrapper } from "../ui/SectionWrapper";

const ROWS = [
  { feature: "Lymphatic drainage technology", us: true, them: false },
  { feature: "Designed for Indian skin tones", us: true, them: false },
  { feature: "Dual-density professional bristles", us: true, them: false },
  { feature: "Dermatologist recommended", us: true, them: false },
  { feature: "Safe for sensitive skin", us: true, them: false },
  { feature: "Visible results in 14 days", us: true, them: false },
  { feature: "Zero chemicals or irritants", us: true, them: true },
  { feature: "Cheap synthetic materials", us: false, them: true },
];

const Check = () => (
  <span
    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold"
    style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
  >
    ✓
  </span>
);

const Cross = () => (
  <span
    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold"
    style={{ backgroundColor: "#e8d5c9", color: "#A0614F" }}
  >
    ✗
  </span>
);

export default function ComparisonTable() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#e8d5c9" }}
    >
      <div className="max-w-3xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            Why Zendecorum
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            Not All Brushes Are Equal
          </h2>
        </div>

        {/* Table */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 4px 24px rgba(61,30,20,0.10)" }}
        >
          {/* Header */}
          <div
            className="grid grid-cols-3 text-center text-xs font-sans font-semibold tracking-widest uppercase py-4 px-6"
            style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
          >
            <div className="text-left">Feature</div>
            <div>Zendecorum</div>
            <div>Cheap Copies</div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              data-ocid={`comparison.item.${i + 1}`}
              className="grid grid-cols-3 items-center text-center px-6 py-4 border-b"
              style={{
                backgroundColor: i % 2 === 0 ? "#fdf8f6" : "#F2E8E1",
                borderColor: "#e8d5c9",
              }}
            >
              <div
                className="text-left font-sans text-sm pr-4"
                style={{ color: "#3D1E14" }}
              >
                {row.feature}
              </div>
              <div className="flex justify-center">
                {row.us ? <Check /> : <Cross />}
              </div>
              <div className="flex justify-center">
                {row.them ? <Check /> : <Cross />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
