import type { Vector3 } from "three";
import type { RegionId } from "@/data/regions";

const MODEL_MIN_Y = -0.08;
const MODEL_MAX_Y = 1.65;

const normalize = (y: number) =>
  (y - MODEL_MIN_Y) / (MODEL_MAX_Y - MODEL_MIN_Y || 1);

export function inferRegionFromPoint(point: Vector3): RegionId {
  const yNorm = normalize(point.y);
  const absX = Math.abs(point.x);
  const isLeft = point.x < 0;

  if (yNorm >= 0.78) {
    return "head";
  }

  if (yNorm >= 0.55) {
    if (absX > 0.18) {
      return isLeft ? "left-arm" : "right-arm";
    }
    return "thorax";
  }

  if (yNorm >= 0.42) {
    if (absX > 0.22) {
      return isLeft ? "left-arm" : "right-arm";
    }
    return "abdomen";
  }

  if (yNorm >= 0.32) {
    return "pelvis";
  }

  if (absX > 0.14) {
    return isLeft ? "left-leg" : "right-leg";
  }

  return "pelvis";
}
