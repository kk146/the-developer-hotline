const VIEW_KEY = 'hotline-home-view';

export type ViewPreference = '3d' | '2d';

/** Visitor's remembered choice between the 3D world and the classic 2D layout. */
export function getPreferredView(): ViewPreference {
  try {
    return window.localStorage.getItem(VIEW_KEY) === '2d' ? '2d' : '3d';
  } catch {
    return '3d';
  }
}

export function setPreferredView(view: ViewPreference) {
  try {
    window.localStorage.setItem(VIEW_KEY, view);
  } catch {
    /* storage unavailable (private mode) — preference just won't persist */
  }
}
