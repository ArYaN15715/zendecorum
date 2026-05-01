interface ImagePlaceholderProps {
  label: string;
  className?: string;
  aspectRatio?: string;
}

export function ImagePlaceholder({
  label,
  className = "",
  aspectRatio = "aspect-[3/4]",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`img-placeholder ${aspectRatio} w-full rounded-lg ${className}`}
    >
      <span className="px-4 text-center">{label}</span>
    </div>
  );
}
