"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useBodyStore } from "@/store/bodyStore";
import { REGION_LOOKUP } from "@/data/regions";

export function IssuePanel() {
  const selectedRegion = useBodyStore((state) => state.selectedRegion);
  const selectedSex = useBodyStore((state) => state.selectedSex);
  const issues = useBodyStore((state) => state.issues);
  const icdSource = useBodyStore((state) => state.icdSource);
  const loading = useBodyStore((state) => state.loading);
  const error = useBodyStore((state) => state.error);
  const note = useBodyStore((state) => state.note);
  const lastUpdated = useBodyStore((state) => state.lastUpdated);

  const title = selectedRegion
    ? REGION_LOOKUP[selectedRegion]?.label ?? "Region"
    : "Region";

  const summary = selectedRegion
    ? REGION_LOOKUP[selectedRegion]?.summary
    : "Select a region to begin.";

  const statusCopy = useMemo(() => {
    if (loading) return "Contacting ICD-11 service...";
    if (icdSource === "icd") return "Live data · ICD API v2";
    if (icdSource === "fallback")
      return "Offline mode · curated ICD-11 excerpts";
    return "Ready";
  }, [icdSource, loading]);

  return (
    <aside className="surface-card h-fit">
      <p className="pill bg-[var(--color-rose)] text-[var(--color-ink-soft)]">
        ICD navigator
      </p>
      <h2 className="mt-[var(--space-s)] text-3xl text-[var(--color-ink)]">
        {title}
      </h2>
      <p className="mt-[var(--space-xs)] text-[var(--color-ink-soft)]">
        {summary}
      </p>

      <div className="mt-[var(--space-lg)] rounded-3xl border border-[var(--color-border)] bg-[var(--color-sky)]/60 p-[var(--space-lg)] text-sm text-[var(--color-ink-soft)]">
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-[var(--color-ink)]">
            {statusCopy}
          </span>
          {lastUpdated && (
            <span>Updated {new Date(lastUpdated).toLocaleTimeString()}</span>
          )}
        </div>
        <p className="mt-1">
          Viewer: {selectedSex === "male" ? "Male body" : "Female body"}
        </p>
        {note && <p className="mt-1 text-xs text-amber-700">{note}</p>}
        {error && (
          <p className="mt-1 text-xs text-red-600">
            {error} (fallback dataset in use)
          </p>
        )}
      </div>

      <div className="mt-[var(--space-lg)] space-y-[var(--space-md)]">
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-20 animate-pulse rounded-2xl bg-[var(--color-sky)]/70"
              />
            ))}
          </div>
        )}

        {!loading && issues.length === 0 && (
          <p className="text-sm text-[var(--color-ink-soft)]">
            No ICD entities found for this region yet. Try another area on the
            model to continue exploring.
          </p>
        )}

        {!loading &&
          issues.map((issue) => (
            <article
              key={`${issue.code}-${issue.title}`}
              className="rounded-2xl border border-[var(--color-border)] bg-white/80 p-[var(--space-md)] shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-[var(--space-s)]">
                <span className="font-mono text-sm text-[var(--color-iris)]">
                  {issue.code}
                </span>
                <span className="text-xs uppercase tracking-wide text-[var(--color-ink-soft)]">
                  {issue.chapter}
                </span>
              </div>
              <h4 className="mt-[var(--space-xs)] text-lg font-semibold text-[var(--color-ink)]">
                {issue.title}
              </h4>
              <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                {issue.description}
              </p>
              {issue.uri && (
                <Link
                  href={issue.uri}
                  target="_blank"
                  className="mt-[var(--space-s)] inline-flex items-center gap-1 text-sm font-medium text-[var(--color-iris)]"
                >
                  Open in ICD Browser
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </article>
          ))}
      </div>
    </aside>
  );
}
