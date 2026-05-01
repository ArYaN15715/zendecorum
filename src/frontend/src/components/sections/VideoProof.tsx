import { SectionWrapper } from "../ui/SectionWrapper";

export default function VideoProof() {
  return (
    <SectionWrapper
      className="w-full py-14 md:py-20"
      style={{ backgroundColor: "#3D1E14" }}
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Label */}
        <p
          className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-4"
          style={{ color: "#d4967e" }}
        >
          See It In Action
        </p>
        <h2
          className="font-serif text-3xl md:text-4xl mb-10"
          style={{ color: "#fdf8f6" }}
        >
          Watch the Transformation
        </h2>

        {/* Video container — empty per spec */}
        <div
          data-ocid="video.container"
          className="w-full rounded-2xl overflow-hidden flex items-center justify-center text-xs font-sans font-medium tracking-widest uppercase"
          style={{
            aspectRatio: "16/9",
            backgroundColor: "transparent",
            border: "2px dashed #d4967e",
            color: "#d4967e",
            minHeight: 220,
          }}
        >
          Product Video Embed
        </div>
      </div>
    </SectionWrapper>
  );
}
