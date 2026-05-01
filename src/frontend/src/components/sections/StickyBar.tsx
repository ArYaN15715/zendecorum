interface StickyBarProps {
  visible: boolean;
}

export default function StickyBar({ visible }: StickyBarProps) {
  return (
    <div
      data-ocid="sticky_bar.panel"
      className="fixed bottom-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        transform: visible ? "translateY(0)" : "translateY(100%)",
        backgroundColor: "#3D1E14",
        boxShadow: "0 -4px 24px rgba(61,30,20,0.25)",
      }}
      aria-hidden={!visible}
    >
      <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Left: product info */}
        <div className="flex flex-col min-w-0">
          <p
            className="font-serif text-sm leading-tight truncate"
            style={{ color: "#fdf8f6" }}
          >
            Lymphatic Contour Face Brush™
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg
                key={i}
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="#d4967e"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
            <span
              className="text-xs font-sans ml-1"
              style={{ color: "#d4967e" }}
            >
              4.9
            </span>
          </div>
        </div>

        {/* Right: Shopify form placeholder */}
        <div
          data-ocid="sticky_bar.shopify_form"
          className="shopify-product-form flex-shrink-0"
          style={{ minWidth: 160 }}
        />
      </div>
    </div>
  );
}
