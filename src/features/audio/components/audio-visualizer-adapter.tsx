/**
 * 音频可视化适配器
 * 提供向后兼容性，同时支持新功能
 * 使用适配器模式安全地集成新的频谱分析器
 */
'use client';

import { isFeatureEnabled } from '@/config/feature-flags';
import { useIsClient } from '@/hooks/use-is-client';
import { DEFAULT_DIMENSIONS } from '../constants';
import { SpectrumAnalyzer } from './spectrum-analyzer';
import { WaveformAnalyzer } from './waveform-analyzer';

interface AudioVisualizerAdapterProps {
  audioClipId?: string;
  width?: number;
  height?: number;
  className?: string;
  type?: 'waveform' | 'spectrum' | 'both';
}

export function AudioVisualizerAdapter({ 
  audioClipId, 
  width = DEFAULT_DIMENSIONS.WIDTH, 
  height = DEFAULT_DIMENSIONS.HEIGHT, 
  className = '',
  type = 'waveform'
}: AudioVisualizerAdapterProps) {
  const isClient = useIsClient();
  
  // 如果不在客户端，不渲染组件
  if (!isClient) {
    return null;
  }
  
  // 如果频谱分析器未启用，始终使用波形分析器
  if (!isFeatureEnabled('SPECTRUM_ANALYZER')) {
    return <WaveformAnalyzer audioClipId={audioClipId} width={width} height={height} className={className} />;
  }
  
  // 根据类型选择合适的可视化器
  switch (type) {
    case 'spectrum':
      return <SpectrumAnalyzer audioClipId={audioClipId} width={width} height={height} className={className} />;
    
    case 'both':
      return (
        <div className={`audio-visualizer-both ${className}`}>
          <WaveformAnalyzer audioClipId={audioClipId} width={width} height={height / 2} />
          <SpectrumAnalyzer audioClipId={audioClipId} width={width} height={height / 2} />
        </div>
      );
    
    case 'waveform':
    default:
      return <WaveformAnalyzer audioClipId={audioClipId} width={width} height={height} className={className} />;
  }
}