import type { CSSProperties } from 'react';
import { useMotion } from './useMotion';

// Ambient fog behind the whole site. Two masked zones, each with two blurred blobs.
// Fixed to the window, behind everything, and never catches clicks.
export default function Fog() {
  const { still } = useMotion();
  // The blobs read --fog-play-state (see animations.css): paused while a demo needs a still page.
  const style = { '--fog-play-state': still ? 'paused' : 'running' } as CSSProperties;

  return (
    <div
      aria-hidden='true'
      style={style}
      className='pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-(--fog-opacity)'
    >
      {/* Hero zone: full width, fades out going down */}
      <div className='absolute inset-x-0 top-0 h-(--fog-hero-height) [-webkit-mask-image:var(--fog-hero-mask)] [mask-image:var(--fog-hero-mask)]'>
        <div className='fog-blob fog-blob-1 fog-hero-a' />
        <div className='fog-blob fog-blob-2 fog-hero-b' />
      </div>
      {/* Margin zone: full height, visible only in the outer margins */}
      <div className='absolute inset-0 [-webkit-mask-image:var(--fog-margin-mask)] [mask-image:var(--fog-margin-mask)]'>
        <div className='fog-blob fog-blob-2 fog-margin-a' />
        <div className='fog-blob fog-blob-1 fog-margin-b' />
      </div>
    </div>
  );
}
