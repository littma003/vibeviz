/**
 * 预设系统
 * 导出所有公共API
 */

// 类型
export type { Preset, PresetType, PresetCategory } from './types';

// Hooks
export { usePresets } from './hooks/use-presets';

// 组件
export { PresetSelector } from './components/preset-selector';

// 存储
export {
  loadCustomPresets,
  saveCustomPresets,
  addCustomPreset,
  deleteCustomPreset,
  updateCustomPreset,
  getCustomPresetsByType,
  clearCustomPresets,
} from './storage';

// 内置预设
export { lightPresets } from './data/light-presets';
export { materialPresets } from './data/material-presets';
