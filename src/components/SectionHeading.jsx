import { Scale } from "lucide-react";

export default function SectionHeading({
  badge,
  title,
  text,
  center = false,
  dark = false,
  width = "max-w-2xl",
}) {
  return (
    <div className={center ? `mx-auto ${width} text-center` : width}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            dark
              ? "border border-amber-500/20 bg-amber-500/10 text-amber-300"
              : "border border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          <Scale size={14} />
          {badge}
        </div>
      )}

      <h2
        className={`mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      {text && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            dark ? "text-white/70" : "text-slate-600"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}