(function () {
  'use strict';

  if (window.__DOUYIN_KEEP_PLAYING__) return;
  window.__DOUYIN_KEEP_PLAYING__ = true;

  // ── Spoof Page Visibility API ──
  const origHiddenDesc =
    Object.getOwnPropertyDescriptor(Document.prototype, 'hidden');

  Object.defineProperty(document, 'hidden', {
    get() { return false; },
    configurable: true,
    enumerable: true,
  });

  if (origHiddenDesc) {
    Object.defineProperty(Document.prototype, 'hidden', {
      get() { return false; },
      configurable: true,
      enumerable: true,
    });
  }

  const origVisDesc =
    Object.getOwnPropertyDescriptor(Document.prototype, 'visibilityState');

  Object.defineProperty(document, 'visibilityState', {
    get() { return 'visible'; },
    configurable: true,
    enumerable: true,
  });

  if (origVisDesc) {
    Object.defineProperty(Document.prototype, 'visibilityState', {
      get() { return 'visible'; },
      configurable: true,
      enumerable: true,
    });
  }

  const origWebkitHiddenDesc =
    Object.getOwnPropertyDescriptor(Document.prototype, 'webkitHidden');

  Object.defineProperty(document, 'webkitHidden', {
    get() { return false; },
    configurable: true,
    enumerable: true,
  });

  if (origWebkitHiddenDesc) {
    Object.defineProperty(Document.prototype, 'webkitHidden', {
      get() { return false; },
      configurable: true,
      enumerable: true,
    });
  }

  const origWebkitVisDesc =
    Object.getOwnPropertyDescriptor(Document.prototype, 'webkitVisibilityState');

  Object.defineProperty(document, 'webkitVisibilityState', {
    get() { return 'visible'; },
    configurable: true,
    enumerable: true,
  });

  if (origWebkitVisDesc) {
    Object.defineProperty(Document.prototype, 'webkitVisibilityState', {
      get() { return 'visible'; },
      configurable: true,
      enumerable: true,
    });
  }

  Object.defineProperty(document, 'hasFocus', {
    value: () => true,
    writable: false,
    configurable: true,
    enumerable: true,
  });

  document.addEventListener(
    'visibilitychange',
    (e) => { e.stopImmediatePropagation(); },
    true
  );

  window.addEventListener(
    'pagehide',
    (e) => { e.stopImmediatePropagation(); },
    true
  );

  // ── Block video suspend / stalled events ──
  // Non-bubbling events fired by Chrome on background-tab <video> elements.
  // Override the shared parent HTMLMediaElement.prototype so both <video>
  // and <audio> are covered from a single choke point.
  // 'waiting' is intentionally NOT blocked — it drives the buffering spinner
  // during legitimate network interruptions.
  const BLOCKED_VIDEO_EVENTS = new Set(['suspend', 'stalled']);

  const origMediaAddEventListener =
    HTMLMediaElement.prototype.addEventListener;

  HTMLMediaElement.prototype.addEventListener = function (
    type,
    handler,
    options
  ) {
    if (BLOCKED_VIDEO_EVENTS.has(type)) return;
    return origMediaAddEventListener.call(this, type, handler, options);
  };

  // ── Periodic fake user activity to defeat idle detection ──
  // Douyin has an idle timer — no mouse/keyboard events for N minutes
  // triggers a "still watching?" pause. Fake a mousemove every 50s.
  // Only run in the top frame (all_frames: true would otherwise create
  // redundant intervals in every iframe).
  function dispatchFakeActivity() {
    var event = new MouseEvent('mousemove', {
      bubbles: true,
      cancelable: true,
      clientX: Math.random() * 100,
      clientY: Math.random() * 100,
    });
    document.dispatchEvent(event);
  }

  if (window === window.top) {
    setInterval(dispatchFakeActivity, 50000);
  }

  if (document.readyState === 'complete') {
    dispatchFakeActivity();
  } else {
    window.addEventListener('load', dispatchFakeActivity);
  }
})();
