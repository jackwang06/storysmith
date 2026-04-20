export function StoryFormPanel({
  copy,
  form,
  onFieldChange,
  onGenerate,
  isGenerating,
  activeStage,
  stages,
  styles,
  lengths,
  endings,
  errorMessage,
  errorTitle
}) {
  return (
    <section className="panel-surface h-full p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
            {copy.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[rgb(var(--ink))]">
            {copy.title}
          </h2>
        </div>
      </div>

      <p className="mt-3 max-w-xl text-sm leading-6 text-[rgb(var(--muted))]">{copy.description}</p>

      {errorMessage ? (
        <div className="mt-4 rounded-2xl border border-[rgba(163,54,42,0.18)] bg-[rgba(253,242,240,0.92)] px-4 py-3 text-sm text-[rgb(var(--ink))]">
          <div className="font-semibold">{errorTitle || copy.errorTitle}</div>
          <div className="mt-1 leading-6 text-[rgb(var(--muted))]">{errorMessage || copy.errorFallback}</div>
        </div>
      ) : null}

      <div className="mt-6 space-y-5">
        <label className="block">
          <span className="field-label">{copy.labels.theme}</span>
          <input
            className="field-input"
            name="theme"
            value={form.theme}
            onChange={onFieldChange}
            placeholder={copy.placeholders.theme}
          />
        </label>

        <label className="block">
          <span className="field-label">{copy.labels.keywords}</span>
          <input
            className="field-input"
            name="keywords"
            value={form.keywords}
            onChange={onFieldChange}
            placeholder={copy.placeholders.keywords}
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-3">
          <label className="block">
            <span className="field-label">{copy.labels.style}</span>
            <select className="field-input" name="style" value={form.style} onChange={onFieldChange}>
              {styles.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="field-label">{copy.labels.length}</span>
            <select className="field-input" name="length" value={form.length} onChange={onFieldChange}>
              {lengths.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="field-label">{copy.labels.ending}</span>
            <select className="field-input" name="ending" value={form.ending} onChange={onFieldChange}>
              {endings.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 rounded-[24px] border border-[rgb(var(--line))] bg-white/75 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
              {copy.stagesTitle}
            </div>
            <div className="mt-2 text-sm text-[rgb(var(--muted))]">
              {isGenerating ? copy.runningHelp : copy.idleHelp}
            </div>
          </div>
          <button
            type="button"
            onClick={onGenerate}
            disabled={isGenerating}
            className="inline-flex min-w-[148px] items-center justify-center rounded-full bg-[rgb(var(--ink))] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[rgba(28,36,39,0.92)] disabled:cursor-wait disabled:bg-[rgba(28,36,39,0.55)]"
          >
            {isGenerating ? copy.generating : copy.generate}
          </button>
        </div>

        <div className="mt-4 grid gap-3">
          {stages.map((stage, index) => {
            const isActive = isGenerating && index === activeStage;
            const isComplete = isGenerating ? index < activeStage : true;

            return (
              <div
                key={stage.key}
                className={`rounded-2xl border px-4 py-3 text-sm transition ${
                  isActive
                    ? "border-[rgba(17,126,121,0.35)] bg-[rgba(218,239,236,0.75)] text-[rgb(var(--accent-strong))]"
                    : isComplete
                      ? "border-[rgba(17,126,121,0.18)] bg-white text-[rgb(var(--ink))]"
                      : "border-[rgb(var(--line))] bg-white/55 text-[rgb(var(--muted))]"
                }`}
              >
                <div className="text-xs font-semibold uppercase tracking-[0.18em]">
                  {stage.stepLabel} {index + 1}
                </div>
                <div className="mt-1 font-medium">{stage.title}</div>
                <div className="mt-2 text-xs leading-5 text-current/80">{stage.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
