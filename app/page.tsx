import { BodyExperience } from "@/components/BodyExperience";

export default function Home() {
  return (
    <main className="bg-[var(--color-shell)] px-6 py-12 text-[var(--color-ink)] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-[40px] border border-[var(--color-border)] bg-white/90 p-[var(--space-xxxl)] shadow-[0_30px_60px_rgba(10,20,40,0.08)]">
          <div className="flex flex-col gap-[var(--space-md)] lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="pill bg-[var(--color-sky)] text-[var(--color-ink-soft)]">
                Auracare Atlas
              </p>
              <h1 className="mt-[var(--space-s)] text-4xl font-semibold leading-tight sm:text-5xl">
                ICD-11 explorer anchored to interactive male & female bodies
              </h1>
              <p className="mt-[var(--space-md)] max-w-2xl text-lg text-[var(--color-ink-soft)]">
                Pick a body surface or tap a clinical region to surface ICD
                destination entities, curated fallback insights, and licensing
                ready codes. Anatomy meshes come from BodyParts3D (BP3D v4.0),
                while diagnoses are ready for the WHO Coding Tool once your
                bearer token is provided.
              </p>
            </div>
            <div className="rounded-3xl bg-[var(--color-sky)]/60 p-[var(--space-lg)] text-sm text-[var(--color-ink-soft)]">
              <p className="font-semibold text-[var(--color-ink)]">
                ICD API: configurable
              </p>
              <p>Set ICD_API_TOKEN env var to enable live querying.</p>
              <p className="mt-2">
                Default mode ships with curated ICD-11 exemplars per region.
              </p>
            </div>
          </div>
        </header>

        <BodyExperience />
      </div>
    </main>
  );
}
