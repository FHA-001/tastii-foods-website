export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${
          align === "center" ? "justify-center" : ""
        } ${dark ? "text-brand-yellow" : "text-brand-red"}`}
      >
        <span aria-hidden className={`h-px w-8 ${dark ? "bg-brand-yellow" : "bg-brand-red"}`} />
        {eyebrow}
        {align === "center" && (
          <span aria-hidden className={`h-px w-8 ${dark ? "bg-brand-yellow" : "bg-brand-red"}`} />
        )}
      </p>
      <h2 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-cream/70" : "text-ink/70"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
