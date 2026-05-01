import { SectionWrapper } from "../ui/SectionWrapper";

export default function DermEndorsement() {
  return (
    <SectionWrapper
      data-ocid="derm.section"
      className="w-full py-12 md:py-16"
      style={{ backgroundColor: "#F2E8E1" }}
    >
      <div className="max-w-2xl mx-auto px-4">
        {/* Label */}
        <p
          className="text-xs font-sans font-medium tracking-[0.25em] uppercase text-center mb-8"
          style={{ color: "#A0614F" }}
        >
          Dermatologist Endorsement
        </p>

        {/* Card */}
        <div
          className="rounded-2xl border p-8 md:p-10 flex flex-col items-center gap-5 text-center"
          style={{
            backgroundColor: "#fdf8f6",
            borderColor: "rgba(160,97,79,0.2)",
            boxShadow: "0 4px 24px rgba(61,30,20,0.08)",
          }}
        >
          {/* Doctor avatar image placeholder */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center border-2 overflow-hidden flex-shrink-0"
            style={{
              backgroundColor: "#F2E8E1",
              borderColor: "rgba(122,62,46,0.25)",
            }}
          >
            <span
              className="font-serif italic text-xs text-center px-2 leading-snug"
              style={{ color: "#7A3E2E" }}
            >
              [DOCTOR AVATAR]
            </span>
          </div>

          {/* Doctor name */}
          <div className="flex flex-col items-center gap-2">
            <p
              className="font-serif font-bold text-xl"
              style={{ color: "#7A3E2E" }}
            >
              Dr. Pranshi Mehra
            </p>
            <p className="font-sans text-xs" style={{ color: "#A0614F" }}>
              MD, Dermatology · AIIMS Delhi · 12+ Years
            </p>
            {/* Verified badge */}
            <span
              className="text-xs font-sans font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: "#7A3E2E", color: "#fdf8f6" }}
            >
              ✓ Verified Dermatologist
            </span>
          </div>

          {/* Divider */}
          <div className="w-10 h-px" style={{ backgroundColor: "#e8d5c9" }} />

          {/* Quote */}
          <blockquote
            className="font-serif text-lg md:text-xl italic leading-relaxed max-w-lg"
            style={{ color: "#3D1E14" }}
          >
            "Lymphatic drainage is the most underrated facial technique. Done
            consistently with the right tool, it naturally reduces puffiness,
            defines the jawline, and gives skin a healthy glow — without any
            invasive procedure."
          </blockquote>

          <p className="font-sans text-sm" style={{ color: "#A0614F" }}>
            — Dr. Pranshi Mehra
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
