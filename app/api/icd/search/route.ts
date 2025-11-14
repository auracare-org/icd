import { NextRequest, NextResponse } from "next/server";
import { REGION_FALLBACK_ISSUES, type Issue } from "@/data/regionalIssues";
import { REGION_LOOKUP, type RegionId } from "@/data/regions";
import { getIcdBearerToken } from "@/lib/icdAuth";

const CHAPTER_FILTER = "00,01,02,04,06,08,09,10,11,12,13,16,18,19,21,22";

type TextField =
  | string
  | {
      "@value"?: string;
      value?: string;
      text?: string;
    }
  | Array<{
      "@value"?: string;
      "@language"?: string;
    }>;

type ICDDestinationEntity = {
  id?: string;
  uri?: string;
  theCode?: string;
  code?: string;
  title?: TextField;
  definition?: TextField;
  longDefinition?: TextField;
  chapter?: string;
  classification?: string;
  parent?: string;
};

type ICDSearchResponse = {
  destinationEntities?: ICDDestinationEntity[];
};

export async function POST(req: NextRequest) {
  let body: { regionId?: RegionId } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { issues: [], error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const { regionId } = body;
  if (!regionId) {
    return NextResponse.json(
      { issues: [], error: "regionId is required" },
      { status: 400 },
    );
  }

  const fallback =
    REGION_FALLBACK_ISSUES[regionId as RegionId] ?? ([] as Issue[]);
  const timestamp = new Date().toISOString();
  const staticToken = process.env.ICD_API_TOKEN;

  let token = staticToken;
  if (!token) {
    try {
      token = await getIcdBearerToken();
    } catch (error) {
      return NextResponse.json({
        issues: fallback,
        source: "fallback",
        error:
          error instanceof Error
            ? error.message
            : "Unable to exchange ICD credentials.",
        note: "Ensure ICD_CLIENT_ID and ICD_CLIENT_SECRET are configured.",
        fetchedAt: timestamp,
      });
    }
  }

  if (!token) {
    return NextResponse.json({
      issues: fallback,
      source: "fallback",
      note:
        "Provide ICD_CLIENT_ID/ICD_CLIENT_SECRET or a static ICD_API_TOKEN to enable live ICD lookups.",
      fetchedAt: timestamp,
    });
  }

  try {
    const meta = REGION_LOOKUP[regionId as RegionId];
    const query = meta?.icdQuery ?? regionId;
    const url = new URL("https://id.who.int/icd/entity/search");
    url.searchParams.set("q", query);
    url.searchParams.set("useFlexisearch", "true");
    url.searchParams.set("chapterFilter", CHAPTER_FILTER);

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`ICD API error ${response.status}`);
    }

    const payload = (await response.json()) as ICDSearchResponse;
    const normalized = normalizeEntities(payload.destinationEntities).slice(
      0,
      8,
    );

    return NextResponse.json({
      issues: normalized.length ? normalized : fallback,
      source: normalized.length ? "icd" : "fallback",
      note: normalized.length ? null : "Live search returned no entities.",
      fetchedAt: timestamp,
    });
  } catch (error) {
    return NextResponse.json({
      issues: fallback,
      source: "fallback",
      error:
        error instanceof Error ? error.message : "Unknown ICD API failure.",
      fetchedAt: timestamp,
    });
  }
}

function normalizeEntities(entities: ICDDestinationEntity[] = []): Issue[] {
  return entities
    .map((entity) => {
      const title = pickText(entity?.title);
      if (!title) return null;

      return {
        code:
          entity?.theCode ??
          entity?.code ??
          entity?.id ??
          entity?.uri ??
          title,
        title,
        description:
          pickText(entity?.definition) ??
          pickText(entity?.longDefinition) ??
          "No definition available from ICD service.",
        chapter: entity?.chapter ??
          (entity?.classification ??
            entity?.parent ??
            "ICD-11 destination entity"),
        uri: typeof entity?.id === "string" ? entity.id : undefined,
      } satisfies Issue;
    })
    .filter(Boolean) as Issue[];
}

function pickText(value: TextField | undefined): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    const en = value.find((entry) => entry?.["@language"] === "en");
    return en?.["@value"] ?? value[0]?.["@value"];
  }
  if (typeof value === "object") {
    return (
      value["@value"] ??
      value.value ??
      (typeof value.text === "string" ? value.text : undefined)
    );
  }
  return undefined;
}
