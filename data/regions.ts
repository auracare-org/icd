export type RegionId =
  | "head"
  | "thorax"
  | "abdomen"
  | "pelvis"
  | "left-arm"
  | "right-arm"
  | "left-leg"
  | "right-leg";

export type RegionMeta = {
  id: RegionId;
  label: string;
  summary: string;
  accent: string;
  icdQuery: string;
};

export const REGION_METADATA: RegionMeta[] = [
  {
    id: "head",
    label: "Head & Face",
    summary: "Neurology, ophthalmology, ENT",
    accent: "linear-gradient(135deg, #4c6bff, #8a9dff)",
    icdQuery: "head disorders",
  },
  {
    id: "thorax",
    label: "Thorax",
    summary: "Cardio-pulmonary & mediastinum",
    accent: "linear-gradient(135deg, #19b8c2, #87eddc)",
    icdQuery: "thorax chest",
  },
  {
    id: "abdomen",
    label: "Abdomen",
    summary: "Digestive organs & spleen",
    accent: "linear-gradient(135deg, #f5a524, #ffd07f)",
    icdQuery: "abdominal organ",
  },
  {
    id: "pelvis",
    label: "Pelvis",
    summary: "Uro-genital & pelvic floor",
    accent: "linear-gradient(135deg, #f46b89, #fbb8c9)",
    icdQuery: "pelvic disorders",
  },
  {
    id: "left-arm",
    label: "Left Arm",
    summary: "Shoulder to fingertips",
    accent: "linear-gradient(135deg, #4cd4ff, #9ae7ff)",
    icdQuery: "upper limb left",
  },
  {
    id: "right-arm",
    label: "Right Arm",
    summary: "Shoulder to fingertips",
    accent: "linear-gradient(135deg, #4cd4ff, #9ae7ff)",
    icdQuery: "upper limb right",
  },
  {
    id: "left-leg",
    label: "Left Leg",
    summary: "Hip to toes",
    accent: "linear-gradient(135deg, #7c5cff, #c0a8ff)",
    icdQuery: "lower limb left",
  },
  {
    id: "right-leg",
    label: "Right Leg",
    summary: "Hip to toes",
    accent: "linear-gradient(135deg, #7c5cff, #c0a8ff)",
    icdQuery: "lower limb right",
  },
];

export const REGION_LOOKUP = Object.fromEntries(
  REGION_METADATA.map((meta) => [meta.id, meta]),
) as Record<RegionId, RegionMeta>;
