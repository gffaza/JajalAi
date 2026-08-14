export type AnalyticsProperties = Record<
  string,
  string | number | boolean | null | undefined
>;

export type PlatformEvent =
  | "page_view"
  | "session_started"
  | "sign_up_started"
  | "sign_up_completed";

export type ExperimentEvent =
  | "experiment_viewed"
  | "experiment_started"
  | "experiment_completed"
  | "experiment_failed"
  | "experiment_shared"
  | "experiment_result_downloaded";

export type IdeaEvent =
  | "idea_submitted"
  | "idea_viewed"
  | "idea_voted"
  | "idea_selected";

export type MonetizationEvent =
  | "pricing_viewed"
  | "premium_clicked"
  | "checkout_started"
  | "payment_completed"
  | "payment_failed"
  | "support_completed";

export type AiEvent =
  | "ai_request_started"
  | "ai_request_completed"
  | "ai_request_failed";

export type AnalyticsEvent =
  | PlatformEvent
  | ExperimentEvent
  | IdeaEvent
  | MonetizationEvent
  | AiEvent
  | (string & {});

export interface AnalyticsClient {
  track(eventName: AnalyticsEvent, properties?: AnalyticsProperties): void;
}

class ConsoleAnalytics implements AnalyticsClient {
  track(eventName: AnalyticsEvent, properties?: AnalyticsProperties): void {
    if (process.env.NODE_ENV === "development") {
      console.info("[analytics]", eventName, properties ?? {});
    }
  }
}

class PostHogAnalytics implements AnalyticsClient {
  constructor(
    private readonly apiKey: string,
    private readonly host: string,
  ) {}

  track(eventName: AnalyticsEvent, properties?: AnalyticsProperties): void {
    // Server-safe capture via PostHog HTTP API when available.
    // Fire-and-forget; never block the user journey.
    const payload = {
      api_key: this.apiKey,
      event: eventName,
      properties: {
        ...properties,
        $lib: "project-lab",
      },
      distinct_id:
        (properties?.distinct_id as string | undefined) ?? "anonymous",
    };

    void fetch(`${this.host}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Swallow network errors — analytics must not break product flows.
    });
  }
}

let client: AnalyticsClient | null = null;

export function getAnalytics(): AnalyticsClient {
  if (client) return client;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host =
    process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

  client = key ? new PostHogAnalytics(key, host) : new ConsoleAnalytics();
  return client;
}

/** Unified event API used across the Lab and experiments. */
export function track(
  eventName: AnalyticsEvent,
  properties?: AnalyticsProperties,
): void {
  getAnalytics().track(eventName, properties);
}
