export type Point = { x: number; y: number }

/** A press and release counts as a click when the pointer moved less than `threshold` pixels. */
export function isClick(down: Point, up: Point, threshold = 5): boolean {
  return Math.hypot(up.x - down.x, up.y - down.y) < threshold
}
