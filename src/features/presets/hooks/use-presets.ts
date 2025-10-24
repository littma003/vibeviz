/**
 * 预设管理 Hook
 */
import { useCallback, useMemo } from 'react';
import { nanoid } from 'nanoid';
import type { Preset, PresetType } from '../types';
import {
  addCustomPreset,
  deleteCustomPreset,
  getCustomPresetsByType,
} from '../storage';
import { lightPresets } from '../data/light-presets';
import { materialPresets } from '../data/material-presets';

/**
 * 获取内置预设
 */
function getBuiltInPresets(type: PresetType): Preset[] {
  switch (type) {
    case 'light':
      return lightPresets;
    case 'material':
      return materialPresets;
    case 'postprocessor':
    case 'particle':
    case 'camera':
      return []; // 待实现
    default:
      return [];
  }
}

/**
 * 使用预设系统
 * 
 * @example
 * // 在 Material Section 中使用
 * const { applyPreset, savePreset } = usePresets();
 * 
 * const handleApplyPreset = (presetId: string) => {
 *   const updatedMaterial = applyPreset(presetId, material);
 *   if (updatedMaterial) {
 *     updateObject(objectId, { material: updatedMaterial });
 *   }
 * };
 */
export function usePresets() {
  /**
   * 获取指定类型的所有预设（内置 + 自定义）
   */
  const getPresets = useCallback((type: PresetType): Preset[] => {
    const builtIn = getBuiltInPresets(type);
    const custom = getCustomPresetsByType(type);
    return [...builtIn, ...custom];
  }, []);
  
  /**
   * 根据 ID 查找预设
   */
  const findPreset = useCallback((presetId: string, type: PresetType): Preset | undefined => {
    const allPresets = getPresets(type);
    return allPresets.find(p => p.id === presetId);
  }, [getPresets]);
  
  /**
   * 应用预设到对象属性
   * 返回更新后的属性对象
   */
  const applyPreset = useCallback(<T extends Record<string, any>>(
    presetId: string,
    currentProperties: T
  ): T | null => {
    // 从 presetId 推断类型
    const allTypes: PresetType[] = ['light', 'material', 'postprocessor', 'particle', 'camera'];
    
    for (const type of allTypes) {
      const preset = findPreset(presetId, type);
      if (preset) {
        // 合并预设属性到当前属性
        return {
          ...currentProperties,
          ...preset.properties,
        } as T;
      }
    }
    
    return null;
  }, [findPreset]);
  
  /**
   * 保存当前属性为预设
   */
  const savePreset = useCallback((
    name: string,
    type: PresetType,
    properties: Record<string, any>,
    description?: string
  ): Preset => {
    const preset: Preset = {
      id: nanoid(),
      name,
      type,
      description,
      properties,
      isBuiltIn: false,
      createdAt: Date.now(),
    };
    
    addCustomPreset(preset);
    return preset;
  }, []);
  
  /**
   * 删除预设
   */
  const deletePreset = useCallback((presetId: string) => {
    deleteCustomPreset(presetId);
  }, []);
  
  /**
   * 获取内置预设
   */
  const getBuiltInPresets = useCallback((type: PresetType): Preset[] => {
    return getPresets(type).filter(p => p.isBuiltIn);
  }, [getPresets]);
  
  /**
   * 获取自定义预设
   */
  const getCustomPresets = useCallback((type: PresetType): Preset[] => {
    return getPresets(type).filter(p => !p.isBuiltIn);
  }, [getPresets]);
  
  return {
    getPresets,
    getBuiltInPresets,
    getCustomPresets,
    findPreset,
    applyPreset,
    savePreset,
    deletePreset,
  };
}
