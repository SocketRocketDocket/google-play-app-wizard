// Google Play App Wizard — Rate App & Google Play In-App Review Bridge
// Uses native Google Play In-App Review API (PlayReviewPlugin) on Android,
// with safe timing milestones and web Play Store fallback.

(function (global) {
  'use strict';

  const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=io.github.socketrocketdocket.playwizard';
  const MIN_SESSIONS_PROMPT = 2;
  const MIN_ITEMS_PROMPT = 10;
  const COOLDOWN_DAYS = 30;

  function getNativePlugin() {
    const cap = global.Capacitor;
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      return (cap.Plugins && cap.Plugins.PlayReview) || null;
    }
    return null;
  }

  // Automatic timing check — polite, never interrupts during onboarding or immediately after dismissal
  function shouldPromptMilestone(engagement, stats) {
    if (!engagement || engagement.rated || engagement.neverAsk) return false;
    if (engagement.lastPromptAt) {
      const daysSince = (Date.now() - engagement.lastPromptAt) / 86400000;
      if (daysSince < COOLDOWN_DAYS) return false;
    }
    const completedAnySection = !!(stats && stats.completedSections > 0);
    const enoughItems = !!(stats && stats.checkedItems >= MIN_ITEMS_PROMPT);
    const enoughSessions = (engagement.sessions || 0) >= MIN_SESSIONS_PROMPT && (stats && stats.checkedItems >= 3);
    return completedAnySection || enoughItems || enoughSessions;
  }

  // Request review: manual=true comes from user clicking "Rate Your App",
  // manual=false comes from a milestone trigger (silent In-App Review only).
  async function requestReview(options) {
    const manual = !!(options && options.manual);
    const plugin = getNativePlugin();

    if (plugin) {
      try {
        const res = await plugin.requestReview({ fallbackToStore: manual });
        return {
          ok: !!(res && res.ok),
          mode: (res && res.mode) || 'in_app_review',
          openedStore: !!(res && res.openedStore)
        };
      } catch (e) {
        console.warn('PlayReview error:', e);
        if (manual) {
          try {
            await plugin.openStoreListing();
            return { ok: true, mode: 'store_listing', openedStore: true };
          } catch (e2) {
            // Fall through to URL open below
          }
        }
        return { ok: false, mode: 'error', message: (e && e.message) || 'Could not launch Google Play review.' };
      }
    }

    // Running in web browser / PWA
    if (manual) {
      global.open(PLAY_STORE_URL, '_blank', 'noopener');
      return { ok: true, mode: 'web_store_link', openedStore: true };
    }
    return { ok: false, mode: 'web_unsupported' };
  }

  global.PLAY_REVIEW = {
    PLAY_STORE_URL,
    isNative: () => !!getNativePlugin(),
    shouldPromptMilestone,
    requestReview
  };
})(window);
