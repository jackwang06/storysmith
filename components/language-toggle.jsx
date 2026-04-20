export function LanguageToggle({ locale, onChange, copy }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
        {copy.label}
      </div>
      <div className="inline-flex rounded-full border border-white/70 bg-white/80 p-1 shadow-sm">
        {["en", "zh"].map((option) => {
          const isActive = locale === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-[rgb(var(--ink))] text-white"
                  : "text-[rgb(var(--muted))] hover:text-[rgb(var(--ink))]"
              }`}
            >
              {copy.options[option]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
