import { NextResponse } from "next/server";
import { track, type AnalyticsEvent } from "@project-lab/analytics";
import { isKillSwitchActive } from "@project-lab/config";
import { assertPayloadSize } from "@project-lab/rate-limit";
import { logger } from "@/lib/logger";

export async function POST(request: Request) {
  if (isKillSwitchActive("analytics")) {
    return NextResponse.json({ ok: false, reason: "disabled" }, { status: 503 });
  }

  const raw = await request.text();
  try {
    assertPayloadSize(new TextEncoder().encode(raw).byteLength);
  } catch {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let body: { event?: string; properties?: Record<string, unknown> };
  try {
    body = JSON.parse(raw) as typeof body;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!body.event || typeof body.event !== "string" || body.event.length > 80) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const props: Record<string, string | number | boolean | null | undefined> = {};
  if (body.properties && typeof body.properties === "object") {
    for (const [k, v] of Object.entries(body.properties)) {
      if (
        typeof v === "string" ||
        typeof v === "number" ||
        typeof v === "boolean" ||
        v === null
      ) {
        props[k] = v;
      }
    }
  }

  track(body.event as AnalyticsEvent, props);
  logger.debug("analytics_event", { event: body.event });
  return NextResponse.json({ ok: true });
}
