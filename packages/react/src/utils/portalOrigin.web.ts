/**
 * Viewport coordinates of the origin of the containing block of an `absolute` element rendered in
 * `document.body`: the document when `body` and `html` are static, the positioned ancestor otherwise.
 */
export function getPortalOrigin(): { top: number; left: number } {
  const positioned = [document.body, document.documentElement].find(
    (element) => getComputedStyle(element).position !== "static"
  )
  if (positioned) {
    const rect = positioned.getBoundingClientRect()
    return {
      top: rect.top + positioned.clientTop,
      left: rect.left + positioned.clientLeft,
    }
  }
  return { top: -window.scrollY, left: -window.scrollX }
}
