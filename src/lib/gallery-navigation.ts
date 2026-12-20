export function swipeDirection(dx: number, dy: number): number {
  if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? 1 : -1;
}

export function nextImageIndex(index: number, direction: number, count: number): number {
  if (count === 0) return index;
  return ((index + direction) % count + count) % count;
}