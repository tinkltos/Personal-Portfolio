/**
 * Telegram WebView utilities
 * Safe detection and optional integration with Telegram WebApp API
 * Never assumes Telegram API availability
 */

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: Record<string, unknown>;
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: Record<string, string>;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  isClosingConfirmationEnabled: boolean;
  ready: () => void;
  expand: () => void;
  close: () => void;
  openLink: (url: string, options?: { tryInstantView?: boolean }) => void;
  openTelegramLink: (url: string) => void;
  openInvoice: (url: string, callback?: (status: string) => void) => void;
  showPopup: (params: {
    title?: string;
    message: string;
    buttons?: Array<{ id?: string; type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive'; text: string }>;
  }, callback?: (buttonId: string) => void) => void;
  showAlert: (message: string, callback?: () => void) => void;
  showConfirm: (message: string, callback?: (confirmed: boolean) => void) => void;
  showScanQrPopup: (params: { text?: string }, callback?: (text: string) => void) => void;
  closeScanQrPopup: () => void;
  readTextFromClipboard: (callback?: (text: string) => void) => void;
  requestWriteAccess: (callback?: (granted: boolean) => void) => void;
  requestContact: (callback?: (granted: boolean) => void) => void;
  enableClosingConfirmation: () => void;
  disableClosingConfirmation: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  onEvent: (eventType: string, callback: (...args: unknown[]) => void) => void;
  offEvent: (eventType: string, callback: (...args: unknown[]) => void) => void;
  sendData: (data: string) => void;
  switchInlineQuery: (query: string, chooseChatTypes?: string[]) => void;
}

let cachedWebApp: TelegramWebApp | null = null;
let detectionDone = false;

/**
 * Safely detect if we're running inside Telegram WebView
 * Checks multiple indicators without assuming API availability
 */
export function isTelegramWebView(): boolean {
  if (typeof window === 'undefined') return false;

  // Check for Telegram WebApp API
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if ((window as any).Telegram?.WebApp) return true;

  // Check User Agent for Telegram iOS/Android
  const ua = navigator.userAgent;
  if (/Telegram/i.test(ua)) return true;

  // Check for Telegram-specific URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('tgWebAppData') || urlParams.has('tgWebAppVersion')) return true;

  return false;
}

/**
 * Get Telegram WebApp instance if available, safely
 */
export function getTelegramWebApp(): TelegramWebApp | null {
  if (cachedWebApp !== null || detectionDone) {
    return cachedWebApp;
  }

  detectionDone = true;

  if (typeof window === 'undefined') return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const webApp = (window as any).Telegram?.WebApp;

  if (webApp && typeof webApp.ready === 'function') {
    cachedWebApp = webApp;
    return webApp;
  }

  return null;
}

/**
 * Call Telegram WebApp.ready() safely
 * Only calls if the API actually exists
 */
export function telegramReady(): boolean {
  const webApp = getTelegramWebApp();
  if (!webApp) return false;

  try {
    webApp.ready();
    return true;
  } catch {
    return false;
  }
}

/**
 * Call Telegram WebApp.expand() safely
 * Useful for expanding the WebView to full height
 */
export function telegramExpand(): boolean {
  const webApp = getTelegramWebApp();
  if (!webApp) return false;

  try {
    webApp.expand();
    return true;
  } catch {
    return false;
  }
}

/**
 * Open external link using Telegram's openLink if available,
 * otherwise fall back to window.open
 */
export function telegramOpenLink(url: string, options?: { tryInstantView?: boolean }): boolean {
  const webApp = getTelegramWebApp();
  if (webApp && typeof webApp.openLink === 'function') {
    try {
      webApp.openLink(url, options);
      return true;
    } catch {
      // Fall through to fallback
    }
  }

  // Fallback: standard window.open
  try {
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  } catch {
    return false;
  }
}

/**
 * Open Telegram-specific link (tg://, @username, etc.)
 */
export function telegramOpenTelegramLink(url: string): boolean {
  const webApp = getTelegramWebApp();
  if (webApp && typeof webApp.openTelegramLink === 'function') {
    try {
      webApp.openTelegramLink(url);
      return true;
    } catch {
      // Fall through
    }
  }

  // Fallback: standard navigation
  try {
    window.location.href = url;
    return true;
  } catch {
    return false;
  }
}

/**
 * Get safe area insets from Telegram WebApp if available,
 * otherwise use CSS environment variables
 */
export function getTelegramSafeAreaInsets(): {
  top: number;
  bottom: number;
  left: number;
  right: number;
} {
  const webApp = getTelegramWebApp();

  if (webApp && webApp.themeParams) {
    // Telegram doesn't directly expose safe area insets via themeParams
    // but we can use viewportHeight vs viewportStableHeight as indicators
    return {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    };
  }

  // Fallback to CSS environment variables (handled in CSS)
  return { top: 0, bottom: 0, left: 0, right: 0 };
}

/**
 * Get Telegram theme parameters for CSS custom properties
 */
export function getTelegramThemeParams(): Record<string, string> | null {
  const webApp = getTelegramWebApp();
  if (webApp?.themeParams) {
    return webApp.themeParams;
  }
  return null;
}

/**
 * Apply Telegram theme parameters to CSS custom properties
 * Safe to call even outside Telegram
 */
export function applyTelegramTheme(): void {
  if (typeof document === 'undefined') return;

  const params = getTelegramThemeParams();
  if (!params) return;

  const root = document.documentElement;

  // Map Telegram theme params to our CSS variables where applicable
  // Telegram provides: bg_color, text_color, hint_color, link_color, button_color, button_text_color, secondary_bg_color
  if (params.bg_color) root.style.setProperty('--tg-bg-color', params.bg_color);
  if (params.text_color) root.style.setProperty('--tg-text-color', params.text_color);
  if (params.hint_color) root.style.setProperty('--tg-hint-color', params.hint_color);
  if (params.link_color) root.style.setProperty('--tg-link-color', params.link_color);
  if (params.button_color) root.style.setProperty('--tg-button-color', params.button_color);
  if (params.button_text_color) root.style.setProperty('--tg-button-text-color', params.button_text_color);
  if (params.secondary_bg_color) root.style.setProperty('--tg-secondary-bg-color', params.secondary_bg_color);
}

/**
 * Listen for Telegram viewport changes (keyboard, expand/collapse)
 */
export function onTelegramViewportChange(callback: (height: number, isExpanded: boolean) => void): (() => void) | null {
  const webApp = getTelegramWebApp();
  if (!webApp || typeof webApp.onEvent !== 'function') return null;

  const handler = () => {
    callback(webApp.viewportHeight, webApp.isExpanded);
  };

  try {
    webApp.onEvent('viewportChanged', handler);
    return () => {
      webApp.offEvent('viewportChanged', handler);
    };
  } catch {
    return null;
  }
}

/**
 * Listen for theme changes
 */
export function onTelegramThemeChange(callback: (themeParams: Record<string, string>) => void): (() => void) | null {
  const webApp = getTelegramWebApp();
  if (!webApp || typeof webApp.onEvent !== 'function') return null;

  const handler = () => {
    if (webApp.themeParams) {
      callback(webApp.themeParams);
    }
  };

  try {
    webApp.onEvent('themeChanged', handler);
    return () => {
      webApp.offEvent('themeChanged', handler);
    };
  } catch {
    return null;
  }
}

/**
 * Initialize Telegram integration safely
 * Call once on app startup
 */
export function initTelegram(): { isTelegram: boolean; webApp: TelegramWebApp | null } {
  const isTg = isTelegramWebView();
  const webApp = isTg ? getTelegramWebApp() : null;

  if (isTg && webApp) {
    // Signal readiness to Telegram
    telegramReady();

    // Apply theme if available
    applyTelegramTheme();

    // Listen for theme changes
    onTelegramThemeChange(applyTelegramTheme);
  }

  return { isTelegram: isTg, webApp };
}

/**
 * Get viewport height - uses Telegram's stable viewport if available
 */
export function getViewportHeight(): number {
  const webApp = getTelegramWebApp();
  if (webApp && webApp.viewportStableHeight) {
    return webApp.viewportStableHeight;
  }
  if (typeof window !== 'undefined') {
    return window.innerHeight;
  }
  return 0;
}

/**
 * Check if Telegram WebApp API is fully available (not just detected)
 */
export function isTelegramWebAppAvailable(): boolean {
  return getTelegramWebApp() !== null;
}