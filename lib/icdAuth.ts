const TOKEN_ENDPOINT =
  process.env.ICD_TOKEN_URL ?? "https://icd.who.int/icdapi/token";

type TokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
};

type CachedToken = {
  value: string;
  expiresAt: number;
};

let cache: CachedToken | null = null;

export async function getIcdBearerToken(): Promise<string | null> {
  const clientId = process.env.ICD_CLIENT_ID;
  const clientSecret = process.env.ICD_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return null;
  }

  if (cache && Date.now() < cache.expiresAt - 60_000) {
    return cache.value;
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64",
  );

  const body = new URLSearchParams({
    grant_type: "client_credentials",
    scope: process.env.ICD_SCOPE ?? "icdapi_access",
  });

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`ICD token request failed: ${response.status}`);
  }

  const payload = (await response.json()) as TokenResponse;
  const expiresAt = Date.now() + payload.expires_in * 1000;

  cache = {
    value: payload.access_token,
    expiresAt,
  };

  return payload.access_token;
}
