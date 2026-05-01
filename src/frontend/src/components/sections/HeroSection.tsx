import { useEffect, useRef, useState } from "react";
import { ImagePlaceholder } from "../ui/ImagePlaceholder";

const TRUST_BADGES = [
  { icon: "🌿", text: "100% Natural" },
  { icon: "✓", text: "Dermatologist Tested" },
  { icon: "♻️", text: "Cruelty Free" },
  { icon: "🇮🇳", text: "Made for Indian Skin" },
];

const PAYMENT_METHODS = [
  "UPI",
  "GPay",
  "PhonePe",
  "RuPay",
  "Visa",
  "Mastercard",
  "Amex",
];

const ORDER_STEPS = [
  { icon: "🛒", label: "Order Placed", date: "May 1" },
  { icon: "🚚", label: "Order Shipped", date: "May 2–3" },
  { icon: "📦", label: "Estimated Delivery", date: "May 6–7" },
];

function UrgencyCounter() {
  const [count, setCount] = useState(247);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + (Math.random() > 0.5 ? 1 : 0));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      data-ocid="hero.urgency_counter"
      className="flex items-center gap-2 text-sm font-sans"
      style={{ color: "#7A3E2E" }}
    >
      <span
        className="inline-block w-2 h-2 rounded-full animate-pulse-fire"
        style={{ backgroundColor: "#7A3E2E" }}
      />
      <span>
        <strong>{count} people</strong> viewing this right now
      </span>
    </div>
  );
}

function PaymentStrip() {
  return (
    <div className="flex flex-col gap-2 pt-1">
      <p className="text-xs font-sans" style={{ color: "#A0614F" }}>
        Secure Payment:
      </p>
      <div className="flex flex-wrap gap-2">
        {PAYMENT_METHODS.map((method) => (
          <span
            key={method}
            className="text-xs font-sans font-bold px-2.5 py-1 rounded-full border"
            style={{
              backgroundColor: "#ffffff",
              borderColor: "rgba(160,97,79,0.2)",
              color: "#3D1E14",
            }}
          >
            {method}
          </span>
        ))}
      </div>
    </div>
  );
}

function OrderTracking() {
  return (
    <div
      className="rounded-xl border p-4 mt-1"
      style={{
        backgroundColor: "#fdf8f6",
        borderColor: "rgba(160,97,79,0.2)",
      }}
    >
      <p
        className="text-xs font-sans font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#A0614F" }}
      >
        Order Tracking
      </p>
      <div className="flex items-start justify-between gap-1">
        {ORDER_STEPS.map((step, i) => (
          <div key={step.label} className="flex items-start gap-1 flex-1">
            <div className="flex flex-col items-center flex-1 min-w-0">
              <div className="flex items-center gap-1 w-full">
                <div className="flex flex-col items-center flex-1 min-w-0">
                  <span className="text-base md:text-lg">{step.icon}</span>
                  <p
                    className="font-sans font-bold text-[10px] md:text-xs text-center mt-1 leading-tight"
                    style={{ color: "#3D1E14" }}
                  >
                    {step.label}
                  </p>
                  <p
                    className="font-sans text-[10px] md:text-xs text-center mt-0.5"
                    style={{ color: "#A0614F" }}
                  >
                    {step.date}
                  </p>
                </div>
                {i < ORDER_STEPS.length - 1 && (
                  <span
                    className="text-sm font-sans mx-1 mt-1 flex-shrink-0"
                    style={{ color: "#A0614F" }}
                  >
                    →
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      data-ocid="hero.section"
      className="w-full"
      style={{ backgroundColor: "#F2E8E1" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
        <div className="flex flex-col md:flex-row gap-8 md:gap-14 items-start">
          {/* Left: Product Image */}
          <div
            className={`w-full md:w-[45%] flex-shrink-0 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
          >
            <ImagePlaceholder
              label="Product Hero Image"
              aspectRatio="aspect-[4/5]"
              className="rounded-2xl"
            />
          </div>

          {/* Right: Content */}
          <div
            className={`w-full md:w-[55%] flex flex-col gap-5 pt-2 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-sans font-medium tracking-widest uppercase w-fit"
              style={{ backgroundColor: "#e8d5c9", color: "#7A3E2E" }}
            >
              ✦ New Launch — Limited Stock
            </div>

            {/* Brand + Product name */}
            <div>
              <p
                className="text-xs font-sans font-medium tracking-[0.25em] uppercase mb-1"
                style={{ color: "#A0614F" }}
              >
                Zendecorum
              </p>
              <h1
                className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight"
                style={{ color: "#3D1E14" }}
              >
                Lymphatic Contour
                <br />
                <em>Face Brush™</em>
              </h1>
            </div>

            {/* Star rating */}
            <div className="flex items-center gap-2" data-ocid="hero.rating">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#7A3E2E"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-sans" style={{ color: "#A0614F" }}>
                4.9 · 2,847 reviews
              </span>
            </div>

            {/* Benefit badges */}
            <div className="flex flex-wrap gap-2">
              {[
                "De-puffs Instantly",
                "Sculpts Jawline",
                "Boosts Lymph Drainage",
                "Reduces Dark Circles",
              ].map((b) => (
                <span
                  key={b}
                  className="text-xs font-sans font-medium px-3 py-1 rounded-full border"
                  style={{
                    borderColor: "#d4967e",
                    color: "#7A3E2E",
                    backgroundColor: "#fdf8f6",
                  }}
                >
                  {b}
                </span>
              ))}
            </div>

            {/* Trust line */}
            <p
              className="font-sans text-sm leading-relaxed"
              style={{ color: "#5e2e1f" }}
            >
              Recommended by <strong>200+ Indian dermatologists</strong> —
              designed for warm-toned, melanin-rich skin that deserves results,
              not just promises.
            </p>

            {/* Shopify form placeholder */}
            <div
              className="shopify-product-form"
              data-ocid="hero.shopify_form"
            />

            {/* Urgency counter */}
            <UrgencyCounter />

            {/* Payment Icons Strip */}
            <PaymentStrip />

            {/* Order Tracking Strip */}
            <OrderTracking />

            {/* Trust icons */}
            <div className="flex flex-wrap gap-4 pt-1">
              {TRUST_BADGES.map((b) => (
                <div
                  key={b.text}
                  className="flex items-center gap-1.5 text-xs font-sans"
                  style={{ color: "#A0614F" }}
                >
                  <span>{b.icon}</span>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
