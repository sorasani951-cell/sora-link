/**
 * Wolkite Digital Hub — Platform Integration Bridge (Part 7)
 *
 * Supports:
 *  1. Standalone Deployment Mode (GitHub Pages / direct browser)
 *  2. Embeddable Mode inside Wolkite Digital Hub (iframe or module mount)
 *
 * URL Parameters supported:
 *  - ?embed=1              -> Enables compact embedded layout (no duplicate Hub navbar)
 *  - ?user=Sora%20Taju     -> Displays authenticated student name from parent platform
 *  - ?userId=wku_001       -> Scopes localStorage progress per student ID
 *  - ?returnUrl=https://.. -> Enables "← Hub" return navigation
 *  - ?apiBase=https://..   -> Optional future REST API endpoint (no-ops if omitted)
 *
 * PostMessage Protocol (iframe integration):
 *  - Child -> Parent: { source: 'WDH_ANATOMY_3D', type: 'WDH_READY' }
 *  - Parent -> Child: { type: 'WDH_INIT', user: { id, name }, returnUrl, apiBase }
 *  - Child -> Parent: { source: 'WDH_ANATOMY_3D', type: 'WDH_RETURN' }
 *  - Child -> Parent: { source: 'WDH_ANATOMY_3D', type: 'WDH_PROGRESS', payload }
 */
export class HubBridge {
  constructor() {
    const params = new URLSearchParams(window.location.search);
    this.isInIframe = (() => {
      try { return window.self !== window.top; } catch (_e) { return true; }
    })();

    this.isEmbedded = params.get('embed') === '1' || params.get('mode') === 'embed' || this.isInIframe;
    this.returnUrl = params.get('returnUrl') || '';
    this.apiBase = params.get('apiBase') || '';
    this.user = {
      id: params.get('userId') || 'local_student',
      name: params.get('user') || ''
    };

    this._onIdentityUpdate = null;

    window.addEventListener('message', (event) => {
      const msg = event?.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'WDH_INIT') {
        if (msg.user) {
          this.user = {
            id: msg.user.id || this.user.id,
            name: msg.user.name || this.user.name
          };
        }
        if (typeof msg.returnUrl === 'string') this.returnUrl = msg.returnUrl;
        if (typeof msg.apiBase === 'string') this.apiBase = msg.apiBase;
        if (this._onIdentityUpdate) this._onIdentityUpdate(this.user);
      }
    });

    // Notify parent Wolkite Digital Hub shell that the module is ready
    if (this.isInIframe && window.parent) {
      window.parent.postMessage({ source: 'WDH_ANATOMY_3D', type: 'WDH_READY', version: '1.0.0' }, '*');
    }
  }

  onIdentityUpdate(cb) {
    this._onIdentityUpdate = cb;
  }

  getStorageKey() {
    const safeId = (this.user.id || 'local_student').replace(/[^a-zA-Z0-9_-]/g, '_');
    return `wdh_anatomy_study_${safeId}_v7`;
  }

  returnToHub() {
    if (this.isInIframe && window.parent) {
      window.parent.postMessage({ source: 'WDH_ANATOMY_3D', type: 'WDH_RETURN' }, '*');
    }
    if (this.returnUrl) {
      window.location.href = this.returnUrl;
    } else if (window.history.length > 1) {
      window.history.back();
    }
  }

  /**
   * Emits progress to parent Wolkite Digital Hub iframe and (if apiBase is configured)
   * sends a non-blocking POST request. Works 100% offline with zero backend dependency.
   */
  async syncProgress(progressSnapshot) {
    if (this.isInIframe && window.parent) {
      window.parent.postMessage({
        source: 'WDH_ANATOMY_3D',
        type: 'WDH_PROGRESS',
        userId: this.user.id,
        payload: progressSnapshot
      }, '*');
    }

    if (this.apiBase) {
      try {
        await fetch(`${this.apiBase.replace(/\/$/, '')}/anatomy/progress`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: this.user.id, ...progressSnapshot })
        });
      } catch (_err) {
        // Silent graceful fallback to localStorage when offline or API unavailable
      }
    }
  }
}
