(function () {
  // Capacitor 7 Native Bridge (graceful no-op on plain web / file://)
  function getPlugins() {
    return (window.Capacitor && window.Capacitor.Plugins) ? window.Capacitor.Plugins : {};
  }

  function isNative() {
    return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  }

  function haptic(style) {
    if (window.state && window.state.reduceMotion) return;
    const { Haptics } = getPlugins();
    try {
      if (Haptics && Haptics.impact) {
        const s = style === 'heavy' ? 'HEAVY' : style === 'medium' ? 'MEDIUM' : 'LIGHT';
        Haptics.impact({ style: s }).catch(() => {});
        return;
      }
      if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        navigator.vibrate(style === 'heavy' ? 32 : style === 'medium' ? 18 : 10);
      }
    } catch {}
  }

  // Saves live in browser storage, which other pages on the same origin (and the player) can edit.
  // Every save is parsed here: no string can carry markup, no number can be infinite
  // (the limit stays above Date.now(), which employee ids are based on).
  function parseSave(raw) {
    return JSON.parse(raw, (key, v) => {
      if (typeof v === 'string') return v.replace(/[<>]/g, '');
      if (typeof v === 'number') return Math.max(-1e15, Math.min(1e15, v));
      return v;
    });
  }

  function esc(v) {
    return String(v === undefined || v === null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function savePref(key, value) {
    try { localStorage.setItem(key, value); } catch {}
    const { Preferences } = getPlugins();
    if (Preferences && Preferences.set) {
      Preferences.set({ key, value: String(value) }).catch(() => {});
    }
  }

  function removePref(key) {
    try { localStorage.removeItem(key); } catch {}
    const { Preferences } = getPlugins();
    if (Preferences && Preferences.remove) {
      Preferences.remove({ key }).catch(() => {});
    }
  }

  async function hydrateFromPreferences(key) {
    const { Preferences } = getPlugins();
    if (!Preferences || !Preferences.get) return null;
    try {
      const res = await Preferences.get({ key });
      if (res && res.value && !localStorage.getItem(key)) {
        localStorage.setItem(key, res.value);
        return res.value;
      }
    } catch {}
    return null;
  }

  function bindAndroidBack(onBack) {
    const { App } = getPlugins();
    if (App && App.addListener) {
      App.addListener('backButton', ({ canGoBack }) => {
        const handled = onBack ? onBack() : false;
        if (!handled && !canGoBack && App.exitApp) App.exitApp();
      });
    }
  }

  // Rewarded ad hook: plugs cleanly into AdMob in native build; grants demo consultation on web
  // onEnd always runs (rewarded, dismissed or failed) so the caller can release its lock
  function showRewardedConsultant(onReward, onEnd) {
    const { AdMob } = getPlugins();
    if (AdMob && AdMob.showRewardVideoAd) {
      Promise.resolve()
        .then(() => AdMob.showRewardVideoAd())
        .then(() => onReward && onReward())
        .catch(() => {})
        .then(() => onEnd && onEnd());
      return;
    }
    if (onReward) onReward();
    if (onEnd) onEnd();
  }

  // Game Center / Play Games hook
  function reportAchievement(id) {
    const { GameServices } = getPlugins();
    if (GameServices && GameServices.unlockAchievement) {
      GameServices.unlockAchievement({ achievementID: id }).catch(() => {});
    }
  }

  window.NativeBridge = {
    isNative,
    haptic,
    parseSave,
    esc,
    savePref,
    removePref,
    hydrateFromPreferences,
    bindAndroidBack,
    showRewardedConsultant,
    reportAchievement
  };
})();
