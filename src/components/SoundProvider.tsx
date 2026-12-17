import { useCallback, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { SoundContext } from './useSound';
import type { Cue } from './useSound';

// Each cue is one short blip: pitch in Hz and length in seconds (40–80 ms).
const CUES: Record<Cue, { freq: number; duration: number }> = {
  navigate: { freq: 440, duration: 0.08 },
  change: { freq: 520, duration: 0.06 },
};
const PEAK_GAIN = 0.04; // low on purpose
const ATTACK = 0.008; // quick fade-in and fade-out so the blip does not click
const SILENCE = 0.0001; // exponential ramps cannot reach exactly 0

// Sound is always on and only ever plays from a click. One AudioContext for the whole site,
// created lazily inside the first click that asks for a cue (browsers block it before a gesture).
export default function SoundProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<AudioContext | null>(null);

  const play = useCallback((cue: Cue) => {
    audioRef.current ??= new AudioContext();
    const audio = audioRef.current;
    if (audio.state === 'suspended') void audio.resume();
    const { freq, duration } = CUES[cue];
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(SILENCE, now);
    gain.gain.exponentialRampToValueAtTime(PEAK_GAIN, now + ATTACK);
    gain.gain.exponentialRampToValueAtTime(SILENCE, now + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration);
  }, []);

  const value = useMemo(() => ({ play }), [play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
