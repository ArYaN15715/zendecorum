import { useRef, useState } from "react";
import { SectionWrapper } from "../ui/SectionWrapper";

const STORIES = [
  {
    name: "Rhea Kapoor",
    location: "Pune",
    concern: "Jawline sculpting",
    avatar: "RK",
    quote:
      "I bought this after seeing it on a reel and honestly didn't expect much. But within 10 days my mom asked me if I'd gotten a facial done. My jawline looks sharper and my skin feels so much less congested. I use it every morning before my serum — it has completely changed how my makeup sits.",
  },
  {
    name: "Tanvi Mehta",
    location: "Ahmedabad",
    concern: "Morning puffiness",
    avatar: "TM",
    quote:
      "My face used to look so bloated in the mornings because of my hormones. I would avoid FaceTime calls before noon. This brush has genuinely changed that. Five minutes every morning and I look awake, defined, and ready. Yeh meri morning routine ka sabse important part ban gaya hai.",
  },
  {
    name: "Kavitha R.",
    location: "Chennai",
    concern: "Dark circles + fatigue",
    avatar: "KR",
    quote:
      "I'm a working mom with two kids — I look tired because I am tired. But this brush is the one thing that visually takes that away. My under-eye area is lighter and my face looks less puffy. Even on bad sleep nights, people are asking me what skincare I'm using.",
  },
  {
    name: "Sanjana P.",
    location: "Hyderabad",
    concern: "Uneven skin tone",
    avatar: "SP",
    quote:
      "Melanin-rich skin like mine needs specific products — most 'glow' things do nothing. This does. After 3 weeks, my skin tone is noticeably more even, my cheekbones look more defined, and my whole face looks more sculpted. I feel so much more confident without makeup now.",
  },
  {
    name: "Pooja Iyer",
    location: "Kochi",
    concern: "Product absorption",
    avatar: "PI",
    quote:
      "My dermatologist suggested lymphatic massage to help my serums absorb better since my skin wasn't responding well. This brush is exactly what she meant. My vitamin C serum now actually seems to work — my skin is brighter and my dark spots are fading faster. Worth every rupee.",
  },
];

export default function StoryTestimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollTo = (idx: number) => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.children[idx] as HTMLElement;
    if (card)
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    setActiveIdx(idx);
  };

  return (
    <SectionWrapper
      className="w-full py-14 md:py-20 overflow-hidden"
      style={{ backgroundColor: "#fdf8f6" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            Customer Stories
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            2,847 Women Can&apos;t Be Wrong
          </h2>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {STORIES.map((s, i) => (
            <div
              key={s.name}
              data-ocid={`testimonials.item.${i + 1}`}
              className="flex-shrink-0 snap-center rounded-2xl p-6 flex flex-col gap-4"
              style={{
                width: "min(85vw, 340px)",
                backgroundColor: "#F2E8E1",
                boxShadow: "0 2px 16px rgba(61,30,20,0.08)",
              }}
              onMouseEnter={() => setActiveIdx(i)}
            >
              {/* Stars */}
              <div className="flex gap-0.5" aria-label="5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg
                    key={n}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#7A3E2E"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p
                className="font-sans text-sm leading-relaxed flex-1"
                style={{ color: "#5e2e1f" }}
              >
                &ldquo;{s.quote}&rdquo;
              </p>

              {/* Concern badge */}
              <span
                className="text-xs font-sans px-2.5 py-1 rounded-full self-start"
                style={{ backgroundColor: "#e8d5c9", color: "#7A3E2E" }}
              >
                {s.concern}
              </span>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-1 border-t"
                style={{ borderColor: "#e8d5c9" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-sans font-bold flex-shrink-0"
                  style={{ backgroundColor: "#d4967e", color: "#fdf8f6" }}
                  aria-hidden="true"
                >
                  {s.avatar}
                </div>
                <div>
                  <p
                    className="font-sans font-semibold text-sm"
                    style={{ color: "#3D1E14" }}
                  >
                    {s.name}
                  </p>
                  <p className="font-sans text-xs" style={{ color: "#A0614F" }}>
                    {s.location} · Verified Buyer
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {STORIES.map((story, i) => (
            <button
              key={story.name}
              type="button"
              data-ocid={`testimonials.dot.${i + 1}`}
              onClick={() => scrollTo(i)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i === activeIdx ? "#7A3E2E" : "#d4967e",
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
