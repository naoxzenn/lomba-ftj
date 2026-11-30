import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AmbientAudio() {
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const note = useRef(0);
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      void audio.current?.close();
    },
    [],
  );
  async function toggle() {
    if (playing) {
      if (timer.current) clearInterval(timer.current);
      timer.current = null;
      await audio.current?.suspend();
      setPlaying(false);
      return;
    }
    try {
      const ctx = audio.current ?? new AudioContext();
      audio.current = ctx;
      await ctx.resume();
      const strike = () => {
        const notes = [261.63, 293.66, 329.63, 392, 440, 392, 329.63, 293.66];
        const frequency = notes[note.current % notes.length] ?? 261.63;
        note.current += 1;
        [1, 2.76, 5.4].forEach((ratio, index) => {
          const oscillator = ctx.createOscillator();
          const gain = ctx.createGain();
          oscillator.type = "sine";
          oscillator.frequency.value = frequency * ratio;
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.055 / (index + 1), ctx.currentTime + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.8);
          oscillator.connect(gain);
          gain.connect(ctx.destination);
          oscillator.start();
          oscillator.stop(ctx.currentTime + 4);
        });
      };
      strike();
      timer.current = setInterval(strike, 1500);
      setPlaying(true);
    } catch {
      setUnavailable(true);
    }
  }
  const label = unavailable
    ? "Audio tidak tersedia di browser ini"
    : playing
      ? "Matikan suara gamelan"
      : "Putar suara gamelan";
  return (
    <Button
      variant="cultural"
      size="icon"
      className="audio-button"
      title={label}
      aria-label={label}
      aria-pressed={playing}
      disabled={unavailable}
      onClick={() => void toggle()}
    >
      {playing ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}
