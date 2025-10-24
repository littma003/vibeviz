/**
 * 音频波形分析器组件
 * 显示音频的时域波形
 */
'use client';

import { useEffect, useRef } from 'react';
import { useWaveformAnalyzer } from '../hooks/use-waveform-analyzer';
import { useIsClient } from '@/hooks/use-is-client';
import { handleAudioError } from '@/lib/error-handler';
import { AUDIO_CONFIG, DEFAULT_DIMENSIONS } from '../constants';

interface WaveformAnalyzerProps {
  audioClipId?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function WaveformAnalyzer({ 
  width = DEFAULT_DIMENSIONS.WIDTH, 
  height = DEFAULT_DIMENSIONS.HEIGHT, 
  className = '' 
}: WaveformAnalyzerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isClient = useIsClient();
  const waveform = useWaveformAnalyzer(AUDIO_CONFIG.WAVEFORM.FFT_SIZE);
  const animationFrameRef = useRef<number | undefined>(undefined);
  
  // 如果不在客户端，不渲染组件
  // 注意：WaveformAnalyzer 是基础功能，不需要特性开关
  if (!isClient) {
    return null;
  }
  
  useEffect(() => {
    if (!canvasRef.current || !waveform) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const draw = () => {
      try {
        // 获取波形数据
        const values = waveform.getValue();
        
        // 清空画布
        ctx.fillStyle = AUDIO_CONFIG.WAVEFORM.BACKGROUND_COLOR;
        ctx.fillRect(0, 0, width, height);
        
        // 绘制波形
        ctx.beginPath();
        ctx.strokeStyle = AUDIO_CONFIG.WAVEFORM.LINE_COLOR;
        ctx.lineWidth = AUDIO_CONFIG.WAVEFORM.LINE_WIDTH;
        
        const sliceWidth = width / values.length;
        let x = 0;
        
        for (let i = 0; i < values.length; i++) {
          const v = values[i];
          // 将 -1 到 1 的值映射到画布高度
          const y = ((v + 1) / 2) * height;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          
          x += sliceWidth;
        }
        
        ctx.stroke();
        
        // 继续动画循环
        animationFrameRef.current = requestAnimationFrame(draw);
      } catch (error) {
        handleAudioError(error, 'WaveformAnalyzer');
      }
    };
    
    draw();
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [waveform, width, height, isClient]);
  
  return (
    <div className={`waveform-analyzer ${className}`}>
      <canvas 
        ref={canvasRef} 
        width={width} 
        height={height}
        style={{ display: 'block' }}
      />
    </div>
  );
}
