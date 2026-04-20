export function SectionCard({ eyebrow, title, description, children, tone = "default" }) {
  const toneClasses =
    tone === "accent"
      ? "border-[rgba(17,126,121,0.18)] bg-[rgba(218,239,236,0.45)]"
      : "border-[rgb(var(--line))] bg-white/78";

  return (
    <section className={`rounded-[26px] border p-5 sm:p-6 ${toneClasses}`}>
      <div className="mb-5 space-y-2">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
          {eyebrow}
        </div>
        <div className="text-2xl font-semibold tracking-tight text-[rgb(var(--ink))]">{title}</div>
        {description ? (
          <p className="max-w-3xl text-sm leading-6 text-[rgb(var(--muted))]">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
