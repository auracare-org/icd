'use client';

import { create } from "zustand";
import type { RegionId } from "@/data/regions";
import type { Issue } from "@/data/regionalIssues";

type Sex = "male" | "female";
type Source = "icd" | "fallback" | null;

type BodyState = {
  selectedRegion: RegionId | null;
  selectedSex: Sex;
  hoverRegion: RegionId | null;
  issues: Issue[];
  icdSource: Source;
  loading: boolean;
  error: string | null;
  note: string | null;
  lastUpdated: string | null;
  selectRegion: (region: RegionId, sex?: Sex) => Promise<void>;
  setHoverRegion: (region: RegionId | null) => void;
};

export const useBodyStore = create<BodyState>((set, get) => ({
  selectedRegion: null,
  selectedSex: "female",
  hoverRegion: null,
  issues: [],
  icdSource: null,
  loading: false,
  error: null,
  note: null,
  lastUpdated: null,
  setHoverRegion: (region) => set({ hoverRegion: region }),
  selectRegion: async (region, sex) => {
    const nextSex = sex ?? get().selectedSex;

    set({
      selectedRegion: region,
      selectedSex: nextSex,
      loading: true,
      error: null,
      note: null,
    });

    try {
      const response = await fetch("/api/icd/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ regionId: region }),
      });

      const payload = await response.json();

      set({
        loading: false,
        issues: payload.issues ?? [],
        icdSource: payload.source ?? "fallback",
        error: payload.error ?? null,
        note: payload.note ?? null,
        lastUpdated: payload.fetchedAt ?? new Date().toISOString(),
      });
    } catch {
      set({
        loading: false,
        icdSource: "fallback",
        error:
          "Unable to reach the ICD-11 service from this environment. Showing curated fallback data instead.",
      });
    }
  },
}));
