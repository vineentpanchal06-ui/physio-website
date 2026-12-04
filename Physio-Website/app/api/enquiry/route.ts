import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { normaliseIndianMobile } from "@/lib/phone";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
} from "@/lib/supabase/admin";
import { enquirySchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

type RateLimitStore = Map<string, number[]>;

const globalStore = globalThis as typeof globalThis & {
  __physioLeadRateLimit?: RateLimitStore;
};

function memoryRateLimit(key: string, now: number): boolean {
  const store =
    globalStore.__physioLeadRateLimit ??
    (globalStore.__physioLeadRateLimit = new Map<string, number[]>());

  const recent = (store.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    store.set(key, recent);
    return false;
  }

  recent.push(now);
  store.set(key, recent);
  return true;
}

async function databaseRateLimit(
  ipHash: string,
  now: number,
): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return true;

  const since = new Date(now - RATE_LIMIT_WINDOW_MS).toISOString();
  const { count, error } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", since);

  if (error) {
    // Do not block a genuine enquiry because a rate-limit check failed.
    console.error("[enquiry] Rate-limit check failed:", error.code);
    return true;
  }

  return (count ?? 0) < RATE_LIMIT_MAX;
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  const host = request.headers.get("host");
  if (host && originUrl.host === host) return true;

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) {
    try {
      return originUrl.origin === new URL(configuredUrl).origin;
    } catch {
      return false;
    }
  }

  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";

  return request.headers.get("x-real-ip") ?? "unknown";
}

function hashIp(ip: string): string {
  const salt =
    process.env.LEAD_HASH_SALT ??
    (process.env.NODE_ENV === "production"
      ? (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "unset-production-salt")
      : "local-development-salt");

  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, message: "This request could not be verified." },
      { status: 403 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Unsupported request format." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 10_000) {
    return NextResponse.json(
      { ok: false, message: "The enquiry is too large." },
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[enquiry] Validation failed:",
        parsed.error.issues.map((issue) => issue.path.join(".")).join(", "),
      );
    }

    return NextResponse.json(
      { ok: false, message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot: pretend everything is fine so bots do not learn anything.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  // Reject submissions that arrive impossibly fast.
  if (data.startedAt && Date.now() - data.startedAt < 1500) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please take a moment to check your details and try again.",
      },
      { status: 400 },
    );
  }

  const nationalPhone = normaliseIndianMobile(data.phone);
  if (!nationalPhone) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      },
      { status: 400 },
    );
  }

  const now = Date.now();
  const ipHash = hashIp(getClientIp(request));

  const withinLimit = isSupabaseConfigured()
    ? await databaseRateLimit(ipHash, now)
    : memoryRateLimit(ipHash, now);

  if (!withinLimit) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many enquiries from this connection. Please call or WhatsApp us instead.",
      },
      { status: 429 },
    );
  }

  const userAgent = (request.headers.get("user-agent") ?? "").slice(0, 300);
  const record = {
    name: data.name,
    phone: nationalPhone,
    area: data.area,
    locality: data.locality,
    preferred_date: data.preferredDate || null,
    preferred_time: data.preferredTime || null,
    service: data.service,
    message: data.message || null,
    consent: true,
    status: "new" as const,
    source: "website",
    utm_source: data.utm?.source ?? null,
    utm_medium: data.utm?.medium ?? null,
    utm_campaign: data.utm?.campaign ?? null,
    utm_content: data.utm?.content ?? null,
    utm_term: data.utm?.term ?? null,
    landing_page: data.pageUrl ?? null,
    referrer: data.referrer ?? null,
    user_agent: userAgent || null,
    ip_hash: ipHash,
  };

  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error } = await supabase.from("leads").insert(record);

    if (error) {
      // Never log patient details. The error code is enough to investigate.
      console.error("[enquiry] Supabase insert failed:", error.code);
      return NextResponse.json(
        {
          ok: false,
          message:
            "We could not save your enquiry. Please call or WhatsApp us and we will help right away.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  // Production must have Supabase configured so no lead is ever lost.
  if (process.env.NODE_ENV === "production") {
    console.error("[enquiry] Supabase is not configured.");
    return NextResponse.json(
      {
        ok: false,
        message:
          "Online enquiries are temporarily unavailable. Please call or WhatsApp us and we will help right away.",
      },
      { status: 503 },
    );
  }

  // Local development fallback so the form can be reviewed before Supabase
  // keys are added. This file is gitignored and never used in production.
  try {
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(
      path.join(directory, "leads.ndjson"),
      `${JSON.stringify({
        id: randomUUID(),
        created_at: new Date(now).toISOString(),
        ...record,
      })}\n`,
      "utf8",
    );

    console.info(
      "[enquiry] Supabase is not configured. Lead saved locally to .data/leads.ndjson.",
    );

    return NextResponse.json({ ok: true });
  } catch {
    console.error("[enquiry] Local fallback storage failed.");
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save your enquiry. Please call or WhatsApp us and we will help right away.",
      },
      { status: 500 },
    );
  }
}
