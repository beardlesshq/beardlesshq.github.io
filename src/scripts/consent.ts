// Consent with vanilla-cookieconsent (MIT), the same as backlap and clear facts.
// The site works fully without JS; with JS off there is no banner and no tracking.
import * as CookieConsent from 'vanilla-cookieconsent';
import ccCss from 'vanilla-cookieconsent/dist/cookieconsent.css?inline';
import themeCss from '../styles/consent.css?inline';
import { startAnalytics, stopAnalytics } from './analytics';

// banner styles ship with the script, not the page: no JS, no banner, no extra CSS
const style = document.createElement('style');
style.textContent = ccCss + themeCss;
document.head.append(style);

function apply() {
  if (CookieConsent.acceptedCategory('analytics')) startAnalytics();
  else stopAnalytics();
}

CookieConsent.run({
  cookie: {
    name: '_bless_consent',
    expiresAfterDays: 182,
    sameSite: 'Lax',
  },
  revision: 0,
  guiOptions: {
    consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true, flipButtons: false },
    preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
  },
  categories: {
    necessary: { enabled: true, readOnly: true },
    analytics: {},
  },
  onConsent: apply,
  onChange: apply,
  language: {
    default: 'en',
    translations: {
      en: {
        consentModal: {
          title: 'cookies, briefly',
          description:
            'we would like to count visits with posthog (eu) to see what works. nothing is stored until you say yes.',
          acceptAllBtn: 'accept',
          acceptNecessaryBtn: 'decline',
          showPreferencesBtn: 'choose',
        },
        preferencesModal: {
          title: 'cookie preferences',
          acceptAllBtn: 'accept all',
          acceptNecessaryBtn: 'decline all',
          savePreferencesBtn: 'save',
          closeIconLabel: 'close',
          sections: [
            {
              title: 'necessary',
              description: 'remembers your choice in the _bless_consent cookie for six months.',
              linkedCategory: 'necessary',
            },
            {
              title: 'analytics',
              description:
                'page views, page leaves and clicks to our ventures, sent to posthog in the eu. no recordings, no ads, no profiles.',
              linkedCategory: 'analytics',
            },
            {
              title: 'questions',
              description: 'write to <a href="mailto:hello@beardless.io">hello@beardless.io</a>.',
            },
          ],
        },
      },
    },
  },
});

// the footer "cookies" link only makes sense when JS runs
document.querySelectorAll<HTMLElement>('[data-cc="show-preferencesModal"]').forEach((el) => {
  el.hidden = false;
});
