import { SectionWrapper } from "../ui/SectionWrapper";

const STEPS = [
  {
    num: "01",
    imgLabel: "STEP 1 IMAGE",
    title: "Cleanse & Prep",
    description:
      "Start with a clean, slightly damp face. Apply a few drops of your favourite facial oil or serum to help the brush glide smoothly.",
  },
  {
    num: "02",
    imgLabel: "STEP 2 IMAGE",
    title: "Sweep & Lift",
    description:
      "Using gentle upward strokes, sweep from your jawline to your temples, from your neck to your chin. Repeat 5–7 times on each side.",
  },
  {
    num: "03",
    imgLabel: "STEP 3 IMAGE",
    title: "Drain & Glow",
    description:
      "Finish with downward strokes along your neck to encourage lymphatic drainage. Your face will feel lighter, look sculpted, and glow naturally.",
  },
];

function StepImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="w-full rounded-xl flex items-center justify-center"
      style={{
        backgroundColor: "#F2E8E1",
        border: "1px solid rgba(160,97,79,0.2)",
        aspectRatio: "4/3",
      }}
    >
      <span
        className="font-serif italic text-sm text-center px-4"
        style={{ color: "#7A3E2E" }}
      >
        [{label}]
      </span>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#e8d5c9" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-3"
            style={{ color: "#A0614F" }}
          >
            The Science Behind It
          </p>
          <h2
            className="font-serif text-3xl md:text-4xl"
            style={{ color: "#3D1E14" }}
          >
            How To Use
          </h2>
        </div>

        {/* 2-column layout */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
          {/* LEFT: Steps */}
          <div className="w-full md:w-1/2 flex flex-col gap-0">
            {STEPS.map((step, i) => (
              <div key={step.num}>
                <div
                  data-ocid={`how_it_works.item.${i + 1}`}
                  className="flex flex-col gap-4 py-6"
                >
                  {/* Step image placeholder */}
                  <StepImagePlaceholder label={step.imgLabel} />

                  {/* Step number + title */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm flex-shrink-0"
                      style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
                    >
                      {step.num}
                    </div>
                    <h3
                      className="font-serif text-xl font-semibold"
                      style={{ color: "#3D1E14" }}
                    >
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className="font-sans text-sm leading-relaxed pl-13"
                    style={{ color: "#5e2e1f", paddingLeft: "52px" }}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Separator */}
                {i < STEPS.length - 1 && (
                  <div
                    className="h-px w-full"
                    style={{ backgroundColor: "#7A3E2E", opacity: 0.2 }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* RIGHT: Large technique image (sticky on desktop) */}
          <div className="w-full md:w-1/2 md:sticky md:top-8">
            <div
              className="w-full rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: "#F2E8E1",
                border: "1px solid rgba(160,97,79,0.2)",
                aspectRatio: "3/4",
              }}
            >
              <span
                className="font-serif italic text-base text-center px-6"
                style={{ color: "#7A3E2E" }}
              >
                [HOW TO USE — TECHNIQUE IMAGE]
              </span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
