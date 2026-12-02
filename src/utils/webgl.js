/** Feature checks used to decide whether to mount the 3D hero at all. */

export function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function prefersDataSaving() {
  const connection = navigator.connection
  return Boolean(connection && (connection.saveData || /2g/.test(connection.effectiveType || '')))
}

/** Run a callback once the browser is idle (after first paint). */
export function whenIdle(callback, timeout = 1200) {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(callback, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(callback, 300)
  return () => window.clearTimeout(id)
}
