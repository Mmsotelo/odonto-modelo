import { Sparkles } from "lucide-react";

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
              ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
              : "border border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          <Sparkles size={14} />
          {badge}
        </div>
      )}

      <h2
        className={`mt-4 text-3xl font-bold tracking-tight leading-tight md:text-5xl ${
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