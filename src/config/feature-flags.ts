/**
 * 特性开关配置
 * 用于安全地启用/禁用新功能
 */
export const featureFlags = {
  // 音频功能
  SPECTRUM_ANALYZER: process.env.NEXT_PUBLIC_ENABLE_SPECTRUM_ANALYZER === 'true',
  BEAT_DETECTION: process.env.NEXT_PUBLIC_ENABLE_BEAT_DETECTION === 'true',
  
  // UI/UX功能
  FLEXIBLE_LAYOUT: process.env.NEXT_PUBLIC_ENABLE_FLEXIBLE_LAYOUT === 'true',
  UNDO_REDO: process.env.NEXT_PUBLIC_ENABLE_UNDO_REDO !== 'false', // 默认启用
  
  // 渲染功能
  ADVANCED_PARTICLES: process.env.NEXT_PUBLIC_ENABLE_ADVANCED_PARTICLES === 'true',
  WEBGPU_ENHANCED: process.env.NEXT_PUBLIC_ENABLE_WEBGPU_ENHANCED === 'true',
  
  // 默认关闭所有新功能（除了 UNDO_REDO）
} as const;

export type FeatureFlag = keyof typeof featureFlags;

/**
 * 检查特性是否启用
 */
export function isFeatureEnabled(feature: FeatureFlag): boolean {
  return featureFlags[feature];
}