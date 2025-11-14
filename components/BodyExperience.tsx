"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useBodyStore } from "@/store/bodyStore";
import { RegionGrid } from "@/components/RegionGrid";
import { IssuePanel } from "@/components/IssuePanel";

const SceneCanvas = dynamic(
  () => import("@/components/BodyCanvas").then((mod) => mod.BodyCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-[540px] w-full animate-pulse rounded-[32px] bg-[#e0e6f6]" />
    ),
  },
);

export function BodyExperience() {
  const selectedRegion = useBodyStore((state) => state.selectedRegion);
  const selectRegion = useBodyStore((state) => state.selectRegion);

  useEffect(() => {
    if (!selectedRegion) {
      void selectRegion("head", "female");
    }
  }, [selectedRegion, selectRegion]);

  return (
    <section className="mt-[var(--space-xxxl)] grid gap-[var(--space-xxxl)] lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-[var(--space-xxl)]">
        <div className="surface-card">
          <div className="mb-[var(--space-md)] flex items-center justify-between gap-[var(--space-s)]">
            <div>
              <p className="pill bg-[var(--color-sky)] text-[var(--color-ink-soft)]">
                Interactive body map
              </p>
              <h2 className="mt-[var(--space-s)] text-3xl text-[var(--color-ink)]">
                Tap a surface to focus the ICD navigator
              </h2>
            </div>
            <div className="hidden text-right text-sm text-[var(--color-ink-soft)] lg:block">
              <p>Male + female anatomical meshes</p>
              <p>BodyParts3D (BP3D v4.0)</p>
            </div>
          </div>
          <SceneCanvas />
        </div>
        <RegionGrid />
      </div>
      <IssuePanel />
    </section>
  );
}
