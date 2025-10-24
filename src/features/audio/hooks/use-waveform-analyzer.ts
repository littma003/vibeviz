import { useAtomValue } from "jotai";
import { useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { audioClipAtom } from "@/features/audio/state";

/**
 * Hook to create and manage a Tone.js waveform analyzer
 */
export function useWaveformAnalyzer(fftSize = 1024) {
  const [isClient, setIsClient] = useState(false);
  const audioClip = useAtomValue(audioClipAtom);
  const waveformRef = useRef<Tone.Waveform | null>(null);
  const playerRef = useRef<Tone.Player | null>(null);

  // 确保只在客户端执行
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !audioClip) {
      if (waveformRef.current) {
        waveformRef.current.dispose();
        waveformRef.current = null;
      }
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
      return;
    }

    try {
      // Create player and waveform analyzer
      const player = new Tone.Player(audioClip.url).toDestination();
      const waveform = new Tone.Waveform(fftSize);
      player.connect(waveform);

      playerRef.current = player;
      waveformRef.current = waveform;
    } catch (error) {
      console.error('波形分析器初始化失败:', error);
    }

    return () => {
      try {
        if (waveformRef.current) {
          waveformRef.current.dispose();
          waveformRef.current = null;
        }
        if (playerRef.current) {
          playerRef.current.dispose();
          playerRef.current = null;
        }
      } catch (error) {
        console.warn('清理波形分析器资源时出错:', error);
      }
    };
  }, [audioClip, fftSize, isClient]);

  return waveformRef.current;
}
