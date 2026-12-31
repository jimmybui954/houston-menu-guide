import { useCallback, useEffect, useRef, useState } from "react";

export type SpeechStatus = "idle" | "playing" | "paused" | "stopped" | "finished" | "error";

function getSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance === "undefined") {
    return null;
  }
  return window.speechSynthesis;
}

function findVoice(voices: SpeechSynthesisVoice[], speechLang: string): SpeechSynthesisVoice | null {
  const wanted = speechLang.toLowerCase();
  const base = wanted.split("-")[0] ?? wanted;
  // Tagalog voices are usually published as "fil".
  const bases = base === "tl" ? ["tl", "fil"] : [base];
  const normalized = voices.map((voice) => ({
    voice,
    lang: voice.lang.replace("_", "-").toLowerCase(),
  }));
  const exact = normalized.find((entry) => entry.lang === wanted);
  if (exact) return exact.voice;
  const loose = normalized.find((entry) => bases.includes(entry.lang.split("-")[0] ?? ""));
  return loose ? loose.voice : null;
}

/**
 * Read-aloud through the browser's Web Speech API.
 * `supported` is null until the browser has been checked (after hydration).
 */
export function useSpeech() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [voiceMissing, setVoiceMissing] = useState(false);
  const runId = useRef(0);
  // Chrome can garbage-collect queued utterances and drop their events unless we hold them.
  const utterances = useRef<SpeechSynthesisUtterance[]>([]);

  useEffect(() => {
    const synth = getSynth();
    setSupported(synth !== null);
    return () => {
      runId.current += 1;
      synth?.cancel();
    };
  }, []);

  const play = useCallback((lines: string[], speechLang: string) => {
    const synth = getSynth();
    const spoken = lines.filter((line) => line.trim() !== "");
    if (!synth || spoken.length === 0) return;

    try {
      synth.cancel();
      const id = ++runId.current;
      const voices = synth.getVoices();
      const voice = findVoice(voices, speechLang);
      setVoiceMissing(voices.length > 0 && voice === null);

      utterances.current = spoken.map((line, index) => {
        const utterance = new SpeechSynthesisUtterance(line);
        utterance.lang = speechLang;
        if (voice) utterance.voice = voice;
        utterance.onerror = (event) => {
          if (runId.current !== id) return;
          if (event.error === "canceled" || event.error === "interrupted") return;
          setStatus("error");
        };
        if (index === spoken.length - 1) {
          utterance.onend = () => {
            if (runId.current === id) setStatus("finished");
          };
        }
        return utterance;
      });

      for (const utterance of utterances.current) synth.speak(utterance);
      setStatus("playing");
    } catch {
      setStatus("error");
    }
  }, []);

  const pause = useCallback(() => {
    const synth = getSynth();
    if (!synth) return;
    synth.pause();
    setStatus("paused");
  }, []);

  const resume = useCallback(() => {
    const synth = getSynth();
    if (!synth) return;
    synth.resume();
    setStatus("playing");
  }, []);

  const stop = useCallback((nextStatus: SpeechStatus = "stopped") => {
    const synth = getSynth();
    runId.current += 1;
    utterances.current = [];
    synth?.cancel();
    setStatus(nextStatus);
  }, []);

  return { supported, status, voiceMissing, play, pause, resume, stop };
}
