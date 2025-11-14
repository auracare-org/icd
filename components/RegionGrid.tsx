"use client";

import { REGION_METADATA } from "@/data/regions";
import { useBodyStore } from "@/store/bodyStore";

export function RegionGrid() {
  const selectedRegion = useBodyStore((state) => state.selectedRegion);
  const hoverRegion = useBodyStore((state) => state.hoverRegion);
  const selectRegion = useBodyStore((state) => state.selectRegion);

  return (
    <div className="surface-card">
      <div className="mb-[var(--space-lg)] flex flex-col gap-[var(--space-xs)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="pill bg-[var(--color-seafoam)] text-[var(--color-ink-soft)]">
            Region shortcuts
          </p>
          <h3 className="mt-[var(--space-xs)] text-2xl text-[var(--color-ink)]">
            Or pick a system from the checklist
          </h3>
        </div>
        {hoverRegion && (
          <span className="text-sm font-medium text-[var(--color-iris)]">
            Hovering • {REGION_METADATA.find((m) => m.id === hoverRegion)?.label}
          </span>
        )}
      </div>
      <div className="grid gap-[var(--space-md)] sm:grid-cols-2">
        {REGION_METADATA.map((region) => {
          const isActive = selectedRegion === region.id;
          const baseClasses =
            "focus-ring flex w-full flex-col gap-[var(--space-xs)] rounded-3xl border p-[var(--space-lg)] text-left transition-all";
          const stateClasses = isActive
            ? "border-transparent bg-[var(--color-iris)] text-white shadow-lg shadow-[rgba(76,107,255,0.35)]"
            : "border-[var(--color-border)] bg-white hover:-translate-y-[2px] hover:shadow-[0_15px_30px_rgba(14,28,47,0.08)]";

          return (
            <button
              key={region.id}
              type="button"
              onClick={() => selectRegion(region.id)}
              className={`${baseClasses} ${stateClasses}`}
            >
              <span
                className="block h-1.5 w-12 rounded-full"
                style={{ background: region.accent }}
              />
              <span className="text-lg font-semibold">{region.label}</span>
              <span
                className={
                  "text-sm " +
                  (isActive ? "text-white/80" : "text-[var(--color-ink-soft)]")
                }
              >
                {region.summary}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
