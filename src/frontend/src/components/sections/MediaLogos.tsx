import { SectionWrapper } from "../ui/SectionWrapper";

const MEDIA = [
  "Vogue India",
  "Harper's Bazaar",
  "Femina",
  "Elle India",
  "Hindustan Times",
  "NDTV Beauty",
  "Cosmopolitan India",
  "Grazia India",
];

export default function MediaLogos() {
  const firstHalf = MEDIA.map((m) => ({ name: m, id: `a-${m}` }));
  const secondHalf = MEDIA.map((m) => ({ name: m, id: `b-${m}` }));
  const doubled = [...firstHalf, ...secondHalf];

  return (
    <SectionWrapper
      className="w-full py-8 overflow-hidden border-y"
      style={{ backgroundColor: "#fdf8f6", borderColor: "#e8d5c9" }}
    >
      <p
        className="text-center text-xs font-sans font-medium tracking-[0.25em] uppercase mb-6"
        style={{ color: "#A0614F" }}
      >
        As Featured In
      </p>

      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
          style={{
            background: "linear-gradient(to right, #fdf8f6, transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10"
          style={{
            background: "linear-gradient(to left, #fdf8f6, transparent)",
          }}
        />

        <div
          className="flex animate-marquee whitespace-nowrap gap-0"
          style={{ width: "max-content" }}
        >
          {doubled.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 flex items-center px-8 text-sm font-serif font-medium tracking-wide"
              style={{ color: "#7A3E2E" }}
            >
              <span className="mr-8">{item.name}</span>
              <span style={{ color: "#d4967e" }}>◆</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
