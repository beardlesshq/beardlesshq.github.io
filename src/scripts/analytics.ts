// Bare-minimum PostHog for beardless.io. Loaded only after analytics consent.
// No cookies: state lives in localStorage under ph_bless*. No autocapture,
// recordings, surveys or remote scripts: page views, page leaves and venture clicks.
import type { PostHog } from 'posthog-js';

let client: Promise<PostHog> | null = null;

function config() {
  const d = document.documentElement.dataset;
  return { key: d.posthogKey, host: d.posthogHost, uiHost: d.posthogUiHost };
}

export function startAnalytics(): Promise<PostHog> | null {
  const { key, host, uiHost } = config();
  if (!key) return null;
  client ??= import('posthog-js').then(({ default: posthog }) => {
    posthog.init(key, {
      api_host: host,
      ui_host: uiHost,
      persistence: 'localStorage',
      persistence_name: 'bless',
      consent_persistence_name: '_bless_ph_consent',
      person_profiles: 'identified_only',
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_external_dependency_loading: true,
      advanced_disable_flags: true,
    });
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing();
    return posthog;
  });
  return client;
}

export async function stopAnalytics(): Promise<void> {
  if (client) {
    const posthog = await client;
    posthog.opt_out_capturing();
    posthog.reset();
    client = null;
  }
  try {
    for (const store of [localStorage, sessionStorage]) {
      for (const k of Object.keys(store)) {
        if (k.startsWith('ph_') || k.startsWith('__ph_')) store.removeItem(k);
      }
    }
  } catch {
    /* storage unavailable */
  }
}

// venture link clicks: which venture, from where. Links work without this.
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-venture]');
  if (!a || !client) return;
  const placement = new URL(a.href).searchParams.get('utm_content') ?? '';
  client.then((ph) =>
    ph.capture('venture_click', { venture: a.dataset.venture, placement }, { send_instantly: true }),
  );
});
