import { SectionCard } from "@/components/section-card";

function LoadingCard({ title, description }) {
  return (
    <div className="rounded-[26px] border border-[rgb(var(--line))] bg-white/70 p-6">
      <div className="h-3 w-24 animate-pulse rounded-full bg-[rgb(var(--accent-soft))]" />
      <div className="mt-4 h-7 w-56 animate-pulse rounded-full bg-[rgba(28,36,39,0.1)]" />
      <div className="mt-3 max-w-xl text-sm leading-6 text-[rgb(var(--muted))]">{description}</div>
      <div className="mt-6 space-y-3">
        <div className="h-4 w-full animate-pulse rounded-full bg-[rgba(28,36,39,0.08)]" />
        <div className="h-4 w-11/12 animate-pulse rounded-full bg-[rgba(28,36,39,0.08)]" />
        <div className="h-4 w-10/12 animate-pulse rounded-full bg-[rgba(28,36,39,0.08)]" />
      </div>
      <div className="mt-4 text-sm font-medium text-[rgb(var(--ink))]">{title}</div>
    </div>
  );
}

export function StoryResultsPanel({
  copy,
  result,
  locale,
  isGenerating,
  activeStage,
  stages,
  onCopyStory,
  onDownloadStory,
  onTranslateStory,
  copyState,
  downloadState,
  isTranslating,
  translationState,
  needsTranslation
}) {
  if (isGenerating) {
    return (
      <section className="panel-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
              {copy.loading.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[rgb(var(--ink))]">
              {copy.loading.title}
            </h2>
          </div>
          <div className="rounded-full border border-[rgba(17,126,121,0.2)] bg-[rgba(218,239,236,0.65)] px-4 py-2 text-sm font-semibold text-[rgb(var(--accent-strong))]">
            {copy.loading.currentStage}: {stages[activeStage]?.title || stages[0]?.title}
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <LoadingCard
            title={copy.loading.cards.outline.title}
            description={copy.loading.cards.outline.description}
          />
          <LoadingCard
            title={copy.loading.cards.story.title}
            description={copy.loading.cards.story.description}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="panel-surface p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
            {copy.results.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[rgb(var(--ink))]">{result.title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {locale === "zh" ? (
            <button
              type="button"
              onClick={onTranslateStory}
              disabled={isTranslating || !needsTranslation}
              className="rounded-full border border-[rgb(var(--line))] bg-[rgba(218,239,236,0.65)] px-4 py-2 text-sm font-semibold text-[rgb(var(--accent-strong))] transition hover:border-[rgb(var(--accent))] disabled:cursor-default disabled:opacity-70"
            >
              {isTranslating
                ? copy.results.actions.translating
                : translationState
                  ? copy.results.actions.translated
                  : copy.results.actions.translate}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onCopyStory}
            className="rounded-full border border-[rgb(var(--line))] bg-white/85 px-4 py-2 text-sm font-semibold text-[rgb(var(--ink))] transition hover:border-[rgb(var(--accent))]"
          >
            {copyState ? copy.results.actions.copied : copy.results.actions.copy}
          </button>
          <button
            type="button"
            onClick={onDownloadStory}
            className="rounded-full border border-[rgb(var(--line))] bg-white/85 px-4 py-2 text-sm font-semibold text-[rgb(var(--ink))] transition hover:border-[rgb(var(--accent))]"
          >
            {downloadState ? copy.results.actions.downloaded : copy.results.actions.download}
          </button>
          <div className="flex flex-wrap items-center gap-2 text-sm text-[rgb(var(--muted))]">
            <span className="rounded-full border border-[rgb(var(--line))] bg-white/80 px-3 py-1">
              {result.meta.genreLabel}
            </span>
            <span className="rounded-full border border-[rgb(var(--line))] bg-white/80 px-3 py-1">
              {result.meta.lengthLabel}
            </span>
            <span className="rounded-full border border-[rgb(var(--line))] bg-white/80 px-3 py-1">
              {result.meta.styleLabel}
            </span>
            <span className="rounded-full border border-[rgb(var(--line))] bg-white/80 px-3 py-1">
              {result.meta.endingLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {locale === "zh" && needsTranslation ? (
          <div className="rounded-[24px] border border-[rgba(17,126,121,0.18)] bg-[rgba(218,239,236,0.45)] px-5 py-4">
            <div className="text-sm font-semibold text-[rgb(var(--ink))]">
              {copy.results.translation.title}
            </div>
            <div className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">
              {copy.results.translation.description}
            </div>
            <div className="mt-2 text-xs leading-5 text-[rgb(var(--muted))]">
              {copy.results.translation.hint}
            </div>
          </div>
        ) : null}
        <SectionCard
          eyebrow={copy.results.outline.eyebrow}
          title={copy.results.outline.title}
          description={copy.results.outline.description}
          tone="accent"
        >
          <ol className="grid gap-3">
            {result.outline.map((item, index) => (
              <li key={item} className="rounded-2xl border border-[rgba(17,126,121,0.16)] bg-white/80 p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                  {copy.results.outline.beatLabel} {index + 1}
                </div>
                <div className="mt-2 text-sm leading-6 text-[rgb(var(--ink))]">{item}</div>
              </li>
            ))}
          </ol>
        </SectionCard>

        <SectionCard
          eyebrow={copy.results.story.eyebrow}
          title={copy.results.story.title}
          description={copy.results.story.description}
        >
          <div className="rounded-[24px] border border-[rgb(var(--line))] bg-[rgba(255,255,255,0.84)] p-5 sm:p-6">
            <div className="mb-4 text-sm text-[rgb(var(--muted))]">{result.subtitle}</div>
            <div className="story-prose space-y-5 text-[1.03rem] leading-8 text-[rgb(var(--ink))]">
              {result.finalStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>
    </section>
  );
}
