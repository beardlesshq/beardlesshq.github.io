// Bare-minimum PostHog for beardless.io. Loaded only after analytics consent.
// No cookies: state lives in localStorage under ph_bless*. No autocapture,
// recordings, surveys or remote scripts: page views, page leaves, venture and contact clicks.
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

// venture and contact link clicks: which one, from where. Links work without this.
document.addEventListener('click', (e) => {
  if (!client) return;
  const target = e.target as Element | null;
  const venture = target?.closest<HTMLAnchorElement>('a[data-venture]');
  if (venture) {
    const placement = new URL(venture.href).searchParams.get('utm_content') ?? '';
    client.then((ph) =>
      ph.capture('venture_click', { venture: venture.dataset.venture, placement }, { send_instantly: true }),
    );
    return;
  }
  const contact = target?.closest<HTMLAnchorElement>('a[data-contact]');
  if (contact) {
    client.then((ph) =>
      ph.capture('contact_click', { placement: contact.dataset.contact }, { send_instantly: true }),
    );
  }
});
