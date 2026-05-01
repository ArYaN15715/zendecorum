import { useCallback, useRef, useState } from "react";
import { SectionWrapper } from "../ui/SectionWrapper";

const TESTIMONIALS = [
  {
    name: "Riya Garg",
    age: 29,
    concern: "Puffy Face",
    result: "De-puffed in 10 days",
    quote:
      "Meri problem thi ki subah uthke mera face bilkul swollen lagta tha — husband toh bol dete the 'aaj bhi neend nahi aayi kya?' After 10 days of using this brush every morning, the puffiness is genuinely gone. My cheekbones are visible ab! Kabhi socha nahi tha ek brush itna kuch kar sakta hai.",
    rating: 5,
  },
  {
    name: "Harini Shetty",
    age: 31,
    concern: "Double Chin",
    result: "Jawline defined in 3 weeks",
    quote:
      "I have always been conscious about my double chin since my 20s. Tried everything — diets, exercises, nothing worked on my face specifically. Three weeks with this brush and my jawline is so much sharper. My saree selfies finally look the way I want them to. Genuinely can't believe it's just a brush.",
    rating: 5,
  },
  {
    name: "Komal Biyani",
    age: 35,
    concern: "Saggy Skin",
    result: "Visible lift in 4 weeks",
    quote:
      "Post-pregnancy mera face bahut loose aur saggy ho gaya tha. I was looking so much older than I felt. Started using this brush daily after my evening skincare and within a month my face looks lifted and toned. My mother-in-law actually asked me which facial I got done — I told her it's this brush and she ordered one too!",
    rating: 5,
  },
  {
    name: "Nidhi Kapoor",
    age: 28,
    concern: "Dark Circles",
    result: "Lighter under-eyes in 2 weeks",
    quote:
      "Office stress aur late nights meri aankhon ke neeche clearly dikhte the. The dark circles were so bad I was wearing heavy concealer every day. After two weeks of gentle under-eye massage with this brush, the darkness has lightened noticeably and the puffiness is gone. I leave for work without concealer now — that's huge for me.",
    rating: 5,
  },
  {
    name: "Priya Malhotra",
    age: 33,
    concern: "Uneven Skin Tone",
    result: "Even & glowing skin",
    quote:
      "My skin tone was very uneven — darker around the jaw and forehead, dull patches everywhere. I was spending so much on serums that barely worked. This brush changed how my skin absorbs everything — my vitamin C serum actually works now. My skin tone has evened out and I have this glow that people keep commenting on. Best 2 minutes of my morning routine.",
    rating: 5,
  },
];

// Interactive Before/After Slider
function BeforeAfterSlider() {
  const [dividerPos, setDividerPos] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.min(100, Math.max(0, (x / rect.width) * 100));
    setDividerPos(pct);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updatePosition(e.clientX);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };
  const onMouseUp = () => {
    isDragging.current = false;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    updatePosition(e.touches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.touches[0].clientX);
  };
  const onTouchEnd = () => {
    isDragging.current = false;
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-16 md:mb-20">
      {/* Left: text */}
      <div className="w-full md:w-[40%] flex flex-col gap-4 text-center md:text-left">
        <p
          className="text-xs font-sans font-semibold tracking-[0.25em] uppercase"
          style={{ color: "#7A3E2E" }}
        >
          The Secret to Ageless Beauty
        </p>
        <h3
          className="font-serif text-2xl md:text-3xl italic leading-snug"
          style={{ color: "#7A3E2E" }}
        >
          Elevate Your Skincare Routine
        </h3>
        <p
          className="font-sans text-sm leading-relaxed"
          style={{ color: "#5e2e1f" }}
        >
          2 minutes a day. Real results. See the transformation that 2,847
          Indian women swear by.
        </p>
        <div className="flex items-center gap-2 justify-center md:justify-start">
          <span className="text-xs font-sans" style={{ color: "#A0614F" }}>
            ◀ Drag to reveal ▶
          </span>
        </div>
      </div>

      {/* Right: interactive slider */}
      <div
        ref={containerRef}
        data-ocid="before_after.slider"
        className="w-full md:w-[60%] relative rounded-2xl overflow-hidden cursor-ew-resize select-none aspect-[3/4] md:aspect-video"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ touchAction: "none" }}
      >
        {/* AFTER (full background) */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: "#E8D5CC" }}
        >
          <span
            className="font-serif italic text-sm text-center px-4"
            style={{ color: "#7A3E2E" }}
          >
            [AFTER IMAGE]
          </span>
        </div>

        {/* BEFORE (clipped left portion) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${dividerPos}%` }}
        >
          <div
            className="absolute inset-0 w-full h-full flex items-center justify-center"
            style={{
              backgroundColor: "#F2E8E1",
              width: containerRef.current
                ? `${containerRef.current.offsetWidth}px`
                : "100vw",
            }}
          >
            <span
              className="font-serif italic text-sm text-center px-4"
              style={{ color: "#7A3E2E" }}
            >
              [BEFORE IMAGE]
            </span>
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 pointer-events-none"
          style={{ left: `${dividerPos}%`, backgroundColor: "#ffffff" }}
        />

        {/* Drag handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-lg pointer-events-none z-10"
          style={{
            left: `${dividerPos}%`,
            backgroundColor: "#ffffff",
            color: "#7A3E2E",
            boxShadow: "0 2px 12px rgba(61,30,20,0.25)",
          }}
        >
          ◀▶
        </div>

        {/* BEFORE label overlay */}
        <div
          className="absolute bottom-3 left-3 text-xs font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded pointer-events-none"
          style={{
            backgroundColor: "#3D1E14",
            color: "#F2E8E1",
            opacity: dividerPos > 10 ? 1 : 0,
            transition: "opacity 0.2s",
          }}
        >
          Before
        </div>

        {/* AFTER label overlay */}
        <div
          className="absolute bottom-3 right-3 text-xs font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded pointer-events-none"
          style={{
            backgroundColor: "#7A3E2E",
            color: "#fdf8f6",
            opacity: dividerPos < 90 ? 1 : 0,
            transition: "opacity 0.2s",
          }}
        >
          After
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#F2E8E1" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            Real Results · Real Women
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            Before &amp; After
          </h2>
          <p
            className="font-sans text-sm mt-3 max-w-md mx-auto"
            style={{ color: "#A0614F" }}
          >
            No filters. No editing. Just 14–21 days of consistent use.
          </p>
        </div>

        {/* Interactive slider */}
        <BeforeAfterSlider />

        {/* Testimonial cards — horizontal scroll on mobile */}
        <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory pb-4 md:overflow-visible md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              data-ocid={`before_after.item.${i + 1}`}
              className="rounded-2xl overflow-hidden hover-lift flex-shrink-0 w-[85vw] sm:w-[45vw] md:w-auto snap-start"
              style={{
                backgroundColor: "#fdf8f6",
                boxShadow: "0 2px 16px rgba(61,30,20,0.08)",
              }}
            >
              {/* Split before/after static photos */}
              <div className="flex relative" style={{ aspectRatio: "4/3" }}>
                {/* BEFORE half */}
                <div
                  className="w-1/2 relative flex items-center justify-center h-full"
                  style={{ backgroundColor: "#F2E8E1" }}
                >
                  <span
                    className="font-serif italic text-xs text-center px-2"
                    style={{ color: "#7A3E2E" }}
                  >
                    [BEFORE]
                  </span>
                  <span
                    className="absolute bottom-2 left-2 text-[10px] font-sans font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: "#3D1E14", color: "#F2E8E1" }}
                  >
                    Before
                  </span>
                </div>

                {/* Thin vertical divider */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-px z-10"
                  style={{ backgroundColor: "#ffffff" }}
                />

                {/* AFTER half */}
                <div
                  className="w-1/2 relative flex items-center justify-center h-full"
                  style={{ backgroundColor: "#E8D5CC" }}
                >
                  <span
                    className="font-serif italic text-xs text-center px-2"
                    style={{ color: "#7A3E2E" }}
                  >
                    [AFTER]
                  </span>
                  <span
                    className="absolute bottom-2 right-2 text-[10px] font-sans font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
                  >
                    After
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className="font-sans font-semibold text-sm"
                      style={{ color: "#3D1E14" }}
                    >
                      {t.name}, {t.age}
                    </p>
                  </div>
                  <div
                    className="flex gap-0.5"
                    aria-label={`${t.rating} stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <svg
                        key={`star-${t.name}-${s}`}
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="#7A3E2E"
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <span
                    className="text-xs font-sans px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "#e8d5c9", color: "#7A3E2E" }}
                  >
                    {t.concern}
                  </span>
                  <span
                    className="text-xs font-sans px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
                  >
                    ✓ {t.result}
                  </span>
                </div>

                <p
                  className="font-sans text-sm leading-relaxed italic"
                  style={{ color: "#5e2e1f" }}
                >
                  "{t.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
