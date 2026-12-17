import { createContext, useContext } from 'react';

export type Cue = 'navigate' | 'change';

export type SoundValue = {
  /** Play a short cue. Call it from a click handler: browsers only allow audio after a user gesture. */
  play: (cue: Cue) => void;
};

// Default for components rendered outside the provider: silent.
export const SoundContext = createContext<SoundValue>({ play: () => {} });

export function useSound(): SoundValue {
  return useContext(SoundContext);
}
