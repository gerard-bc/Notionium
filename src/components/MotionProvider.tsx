import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { MotionContext } from './useMotion';

// Decides whether ambient motion may run. A demo about noticing small changes
// must never play against a moving background, so motion freezes while any demo
// is on screen, and for the rest of the session once a demo has been used,
// so repeating a comparison always happens under identical conditions.
export default function MotionProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState<ReadonlySet<string>>(new Set());
  const [locked, setLocked] = useState(false);

  const register = useCallback((id: string) => {
    setVisible((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  const unregister = useCallback((id: string) => {
    setVisible((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const lock = useCallback(() => setLocked(true), []);

  const value = useMemo(
    () => ({ still: locked || visible.size > 0, register, unregister, lock }),
    [locked, visible, register, unregister, lock],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
