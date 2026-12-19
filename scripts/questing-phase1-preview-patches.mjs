/**
 * Non-copy technical patches for the Phase 1 bundled preview template string.
 */

export function neutralizePremountDomEventHandlers(html) {
  return html.replace(/\s+onLoad="\{\{\s*mapReady\s*\}\}"/gi, "");
}

/**
 * Phase 1 map uses discrete mapZ levels (not browser zoom). Add two-finger pinch
 * on [data-qmap] that calls mapZoom().
 */
export function patchPhase1MapPinchZoom(html) {
  if (html.includes("mapTouchStart = (e)")) return html;

  const pinchMethods = `mapPinchDist = null;
  mapTouchStart = (e) => {
    const pm = this._mapPullH || (this._mapPullH = this.pullH('map'));
    if (e.touches && e.touches.length === 2) {
      if (e.cancelable) e.preventDefault();
      const t = e.touches;
      this.mapPinchDist = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      return;
    }
    pm.tS(e);
  };
  mapTouchMove = (e) => {
    if (e.touches && e.touches.length === 2 && this.mapPinchDist != null) {
      if (e.cancelable) e.preventDefault();
      const t = e.touches;
      const d = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      const delta = d - this.mapPinchDist;
      if (Math.abs(delta) > 42) {
        this.mapZoom(delta > 0 ? 1 : -1);
        this.mapPinchDist = d;
      }
      return;
    }
    const pm = this._mapPullH;
    if (pm) pm.tM(e);
  };
  mapTouchEnd = (e) => {
    if (this.mapPinchDist != null && (!e.touches || e.touches.length < 2)) {
      this.mapPinchDist = null;
      return;
    }
    const pm = this._mapPullH;
    if (pm) pm.tE();
  };
  `;

  let out = html;
  if (!out.includes("mapZoom = (dir)")) {
    throw new Error("patchPhase1MapPinchZoom: mapZoom not found in Phase 1 template");
  }
  out = out.replace("mapZoom = (dir)", `${pinchMethods}mapZoom = (dir)`);

  out = out.replace(
    /(<div data-qmap="1"[\s\S]*?)onTouchStart="\{\{\s*mpTS\s*\}\}" onTouchMove="\{\{\s*mpTM\s*\}\}" onTouchEnd="\{\{\s*mpTE\s*\}\}"/,
    '$1onTouchStart="{{ mapTouchStart }}" onTouchMove="{{ mapTouchMove }}" onTouchEnd="{{ mapTouchEnd }}"',
  );

  if (!out.includes('onTouchStart="{{ mapTouchStart }}"')) {
    throw new Error("patchPhase1MapPinchZoom: data-qmap touch handlers not updated");
  }

  out = out.replace(
    "mpPU: pm.pU });",
    "mpPU: pm.pU, mapTouchStart: this.mapTouchStart, mapTouchMove: this.mapTouchMove, mapTouchEnd: this.mapTouchEnd });",
  );

  return out.replace(
    /(<div data-qmap="1"[^>]*touch-action:\s*)pan-x pan-y/,
    "$1none",
  );
}