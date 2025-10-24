/**
 * 音频频谱分析器组件
 * 使用特性开关控制是否启用
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { isFeatureEnabled } from '@/config/feature-flags';
import { useAudioClip } from '../hooks/use-audio-clip';
import { useIsClient } from '@/hooks/use-is-client';
import { handleAudioError, safeDisconnect, safeCloseAudioContext } from '@/lib/error-handler';
import { AUDIO_CONFIG, DEFAULT_DIMENSIONS } from '../constants';

interface SpectrumAnalyzerProps {
  audioClipId?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function SpectrumAnalyzer({ 
  audioClipId, 
  width = DEFAULT_DIMENSIONS.WIDTH, 
  height = DEFAULT_DIMENSIONS.HEIGHT, 
  className = '' 
}: SpectrumAnalyzerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const isClient = useIsClient();
  const { audioClip } = useAudioClip(audioClipId);
  
  // 如果特性开关关闭或不在客户端，不渲染组件
  if (!isClient || !isFeatureEnabled('SPECTRUM_ANALYZER')) {
    return null;
  }

  useEffect(() => {
    if (!canvasRef.current || !audioClip) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 创建分析器节点
    let audioContext: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let source: MediaElementAudioSourceNode | null = null;
    
    try {
      // 创建音频上下文
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = AUDIO_CONFIG.SPECTRUM.FFT_SIZE;
      
      // 创建音频源但不连接到输出，避免重复播放
      source = audioContext.createMediaElementSource(audioClip);
      source.connect(analyser);
      
      // 不直接连接到音频上下文的目的地，避免音频重复播放
      
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      // 绘制频谱
      const draw = () => {
        if (!analyser || !ctx) return;
        
        requestAnimationFrame(draw);
        
        analyser.getByteFrequencyData(dataArray);
        
        ctx.fillStyle = AUDIO_CONFIG.SPECTRUM.BACKGROUND_COLOR;
        ctx.fillRect(0, 0, width, height);
        
        const barWidth = (width / bufferLength) * AUDIO_CONFIG.SPECTRUM.BAR_WIDTH_MULTIPLIER;
        let barHeight;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
          barHeight = (dataArray[i] / 255) * height;
          
          const r = barHeight + AUDIO_CONFIG.SPECTRUM.COLOR.RED_OFFSET * (i / bufferLength);
          const g = AUDIO_CONFIG.SPECTRUM.COLOR.GREEN_MULTIPLIER * (i / bufferLength);
          const b = AUDIO_CONFIG.SPECTRUM.COLOR.BLUE_VALUE;
          
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.fillRect(x, height - barHeight, barWidth, barHeight);
          
          x += barWidth + 1;
        }
      };
      
      draw();
      setIsInitialized(true);
    } catch (error) {
      handleAudioError(error, 'SpectrumAnalyzer');
    }
    
    return () => {
      // 清理资源
      safeDisconnect(source, '音频源');
      safeDisconnect(analyser, '分析器');
      safeCloseAudioContext(audioContext);
    };
  }, [audioClip, width, height, isClient]);
  
  return (
    <div className={`spectrum-analyzer ${className}`}>
      <canvas 
        ref={canvasRef} 
        width={width} 
        height={height}
        style={{ display: 'block' }}
      />
      {!isInitialized && (
        <div className="text-xs text-gray-500">初始化频谱分析器...</div>
      )}
    </div>
  );
}