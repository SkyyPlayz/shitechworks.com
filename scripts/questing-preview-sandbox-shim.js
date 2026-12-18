/** Injected at the top of questing preview shells for opaque-origin sandbox iframes. */
(function () {
  if (window.__questingPreviewSandboxShim) return;
  window.__questingPreviewSandboxShim = true;

  function memoryStore() {
    const map = new Map();
    return {
      get length() {
        return map.size;
      },
      key(index) {
        const keys = [...map.keys()];
        return keys[index] ?? null;
      },
      getItem(key) {
        const k = String(key);
        return map.has(k) ? map.get(k) : null;
      },
      setItem(key, value) {
        map.set(String(key), String(value));
      },
      removeItem(key) {
        map.delete(String(key));
      },
      clear() {
        map.clear();
      },
    };
  }

  function storageWorks(storage) {
    try {
      const probe = "__questing_preview_storage_probe__";
      storage.setItem(probe, "1");
      storage.removeItem(probe);
      return true;
    } catch {
      return false;
    }
  }

  function patchStorage(name) {
    let backing = memoryStore();
    try {
      const native = window[name];
      if (native && storageWorks(native)) return;
    } catch {
      /* blocked in sandboxed opaque-origin iframes */
    }
    try {
      Object.defineProperty(window, name, {
        configurable: true,
        enumerable: true,
        get() {
          return backing;
        },
        set(next) {
          backing = next && typeof next === "object" ? next : memoryStore();
        },
      });
    } catch {
      window[name] = backing;
    }
  }

  patchStorage("localStorage");
  patchStorage("sessionStorage");

  if (typeof window.indexedDB === "undefined") {
    const absent = {
      open() {
        const req = { error: new DOMException("indexedDB unavailable", "SecurityError") };
        queueMicrotask(() => req.onerror && req.onerror({ target: req }));
        return req;
      },
      deleteDatabase() {
        const req = {};
        queueMicrotask(() => req.onsuccess && req.onsuccess({ target: req }));
        return req;
      },
      databases() {
        return Promise.resolve([]);
      },
    };
    try {
      Object.defineProperty(window, "indexedDB", {
        configurable: true,
        enumerable: true,
        value: absent,
      });
    } catch {
      window.indexedDB = absent;
    }
  }
})();