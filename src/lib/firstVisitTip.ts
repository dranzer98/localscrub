const STORAGE_PREFIX = 'localscrub-tip-dismissed-v1:'

export function tipStorageKey(tipId: string): string {
  return `${STORAGE_PREFIX}${tipId}`
}

export function isTipDismissed(tipId: string): boolean {
  try {
    return localStorage.getItem(tipStorageKey(tipId)) === '1'
  } catch {
    return false
  }
}

export function dismissTip(tipId: string): void {
  try {
    localStorage.setItem(tipStorageKey(tipId), '1')
  } catch {
    /* private mode */
  }
}
