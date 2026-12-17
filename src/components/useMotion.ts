import { createContext, useContext } from 'react';

export type MotionValue = {
  /** True while ambient motion (the fog drift) must be frozen. */
  still: boolean;
  /** A demo says "I am on screen". Pair with unregister. */
  register: (id: string) => void;
  /** The demo left the screen (or unmounted). */
  unregister: (id: string) => void;
  /** The reader used a demo: motion stays frozen for the rest of the session. */
  lock: () => void;
};

// Default for components rendered outside the provider: nothing is frozen, calls do nothing.
export const MotionContext = createContext<MotionValue>({
  still: false,
  register: () => {},
  unregister: () => {},
  lock: () => {},
});

export function useMotion(): MotionValue {
  return useContext(MotionContext);
}
