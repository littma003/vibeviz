/**
 * 预设存储管理
 * 使用 localStorage 存储用户自定义预设
 */
import type { Preset, PresetType } from './types';
import { PRESET_STORAGE_KEY } from './types';

/**
 * 加载自定义预设
 */
export function loadCustomPresets(): Preset[] {
  try {
    const stored = localStorage.getItem(PRESET_STORAGE_KEY);
    if (!stored) return [];
    
    const presets = JSON.parse(stored) as Preset[];
    return presets;
  } catch (error) {
    console.error('加载自定义预设失败:', error);
    return [];
  }
}

/**
 * 保存自定义预设
 */
export function saveCustomPresets(presets: Preset[]): void {
  try {
    localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
  } catch (error) {
    console.error('保存自定义预设失败:', error);
  }
}

/**
 * 添加自定义预设
 */
export function addCustomPreset(preset: Preset): void {
  const presets = loadCustomPresets();
  presets.push(preset);
  saveCustomPresets(presets);
}

/**
 * 删除自定义预设
 */
export function deleteCustomPreset(presetId: string): void {
  const presets = loadCustomPresets();
  const filtered = presets.filter(p => p.id !== presetId);
  saveCustomPresets(filtered);
}

/**
 * 更新自定义预设
 */
export function updateCustomPreset(presetId: string, updates: Partial<Preset>): void {
  const presets = loadCustomPresets();
  const index = presets.findIndex(p => p.id === presetId);
  
  if (index !== -1) {
    presets[index] = { ...presets[index], ...updates };
    saveCustomPresets(presets);
  }
}

/**
 * 根据类型获取自定义预设
 */
export function getCustomPresetsByType(type: PresetType): Preset[] {
  const presets = loadCustomPresets();
  return presets.filter(p => p.type === type);
}

/**
 * 清空所有自定义预设
 */
export function clearCustomPresets(): void {
  try {
    localStorage.removeItem(PRESET_STORAGE_KEY);
  } catch (error) {
    console.error('清空自定义预设失败:', error);
  }
}
