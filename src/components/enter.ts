import type { CSSProperties } from 'react';

// Article blocks stagger from index 2 (rail and hero are 0 and 1). Later blocks share this
// last index so a long article never makes the reader wait. The footer comes right after.
export const ENTER_MAX = 6;

// Entrance helper: `<div className='enter' style={enter(2)}>`.
// `i` is the block's position; the stagger delay is `i * --stagger-enter` (see animations.css).
// Use the `enter-fade` class instead of `enter` where a transform would clash (the sticky rail).
export function enter(i: number): CSSProperties {
  return { '--i': i } as CSSProperties;
}
