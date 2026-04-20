"use client";

import { startTransition, useEffect, useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { StoryFormPanel } from "@/components/story-form-panel";
import { StoryResultsPanel } from "@/components/story-results-panel";
import { requestStoryResult, requestStoryTranslation } from "@/lib/story-client";
import { buildExportText, localizeStoryResult } from "@/lib/translate";
import { getCopy, getGenerationStages } from "@/lib/ui-copy";
import {
  endingOptions,
  getLocalizedOptions,
  lengthOptions,
  styleOptions
} from "@/schemas/story";

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function StorysmithWorkbench({ initialRequest, initialResult }) {
  const [locale, setLocale] = useState("en");
  const [form, setForm] = useState(initialRequest);
  const [result, setResult] = useState(initialResult);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [copyState, setCopyState] = useState(false);
  const [downloadState, setDownloadState] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [translationError, setTranslationError] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationState, setTranslationState] = useState(false);

  const copy = getCopy(locale);
  const stages = getGenerationStages(locale).map((stage) => ({
    ...stage,
    stepLabel: locale === "zh" ? "步骤" : "Step"
  }));
  const localizedResult = localizeStoryResult(result, locale);
  const localizedStyles = getLocalizedOptions(styleOptions, locale);
  const localizedLengths = getLocalizedOptions(lengthOptions, locale);
  const localizedEndings = getLocalizedOptions(endingOptions, locale);
  const needsTranslation = locale === "zh" && !result.localized?.zh;

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleLocaleChange(nextLocale) {
    startTransition(() => {
      setLocale(nextLocale);
    });
  }

  async function handleGenerate() {
    setIsGenerating(true);
    setActiveStage(0);
    setCopyState(false);
    setDownloadState(false);
    setErrorMessage("");
    setTranslationError("");
    setTranslationState(false);
    setIsTranslating(false);

    try {
      const nextResult = await requestStoryResult(form, setActiveStage);

      startTransition(() => {
        setResult(nextResult);
        setIsGenerating(false);
        setTranslationError("");
      });
    } catch (error) {
      startTransition(() => {
        setIsGenerating(false);
        setErrorMessage(error instanceof Error ? error.message : copy.form.errorFallback);
      });
    }
  }

  async function handleTranslateStory() {
    if (!needsTranslation || isTranslating) {
      return;
    }

    setTranslationError("");
    setTranslationState(false);
    setIsTranslating(true);

    try {
      const translation = await requestStoryTranslation({
        title: result.title,
        outline: result.outline,
        finalStory: result.finalStory
      });

      startTransition(() => {
        setResult((current) => ({
          ...current,
          localized: {
            ...(current.localized ?? {}),
            zh: translation.story
          }
        }));
        setIsTranslating(false);
        setTranslationState(true);
      });
    } catch (error) {
      startTransition(() => {
        setIsTranslating(false);
        setTranslationError(
          error instanceof Error ? error.message : copy.form.translationErrorFallback
        );
      });
    }
  }

  async function handleCopyStory() {
    if (!navigator?.clipboard) {
      return;
    }

    await navigator.clipboard.writeText(
      `${localizedResult.title}\n\n${localizedResult.finalStory.join("\n\n")}`
    );
    setCopyState(true);

    setTimeout(() => {
      setCopyState(false);
    }, 1400);
  }

  function handleDownloadStory() {
    const blob = new Blob([buildExportText(localizedResult, copy)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const filenameBase = slugify(localizedResult.title) || "storysmith-story";

    link.href = url;
    link.download = `${filenameBase}.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setDownloadState(true);
    setTimeout(() => {
      setDownloadState(false);
    }, 1400);
  }

  return (
    <>
      <header className="panel-surface overflow-hidden px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex rounded-full border border-white/70 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))]">
                StorySmith
              </span>
              <span className="inline-flex rounded-full bg-[rgb(var(--accent-soft))] px-3 py-1 text-xs font-semibold text-[rgb(var(--accent-strong))]">
                {copy.hero.kicker}
              </span>
            </div>
            <div className="space-y-3">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[rgb(var(--ink))] sm:text-5xl">
                {copy.hero.title}
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[rgb(var(--muted))] sm:text-lg">
                {copy.hero.description}
              </p>
            </div>
          </div>

          <div className="flex w-full max-w-[420px] flex-col gap-4">
            <div className="flex justify-start xl:justify-end">
              <LanguageToggle locale={locale} onChange={handleLocaleChange} copy={copy.languageSwitch} />
            </div>
            <div className="grid gap-3 text-sm text-[rgb(var(--muted))] sm:grid-cols-3 xl:grid-cols-1">
              {copy.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/60 bg-white/75 px-4 py-3"
                >
                  <div className="text-xs uppercase tracking-[0.18em]">{stat.label}</div>
                  <div className="mt-1 font-semibold text-[rgb(var(--ink))]">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[minmax(340px,420px)_minmax(0,1fr)]">
        <StoryFormPanel
          copy={copy.form}
          form={form}
          onFieldChange={handleFieldChange}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          activeStage={activeStage}
          stages={stages}
          styles={localizedStyles}
          lengths={localizedLengths}
          endings={localizedEndings}
          errorMessage={translationError || errorMessage}
          errorTitle={translationError ? copy.form.translationErrorTitle : copy.form.errorTitle}
        />

        <StoryResultsPanel
          copy={copy}
          result={localizedResult}
          locale={locale}
          isGenerating={isGenerating}
          activeStage={activeStage}
          stages={stages}
          onCopyStory={handleCopyStory}
          onDownloadStory={handleDownloadStory}
          onTranslateStory={handleTranslateStory}
          copyState={copyState}
          downloadState={downloadState}
          isTranslating={isTranslating}
          translationState={translationState}
          needsTranslation={needsTranslation}
        />
      </div>
    </>
  );
}
