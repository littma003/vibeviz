/**
 * 预设系统类型定义
 */

/**
 * 预设类型
 */
export type PresetType = 
  | 'light'           // 灯光预设
  | 'material'        // 材质预设
  | 'postprocessor'   // 后期处理预设
  | 'particle'        // 粒子系统预设
  | 'camera';         // 相机预设

/**
 * 预设接口
 */
export interface Preset {
  /** 唯一标识符 */
  id: string;
  /** 预设名称 */
  name: string;
  /** 预设类型 */
  type: PresetType;
  /** 预设描述 */
  description?: string;
  /** 预设属性 */
  properties: Record<string, any>;
  /** 是否为内置预设 */
  isBuiltIn: boolean;
  /** 创建时间 */
  createdAt: number;
  /** 预览图（可选） */
  thumbnail?: string;
  /** 标签 */
  tags?: string[];
}

/**
 * 预设分类
 */
export interface PresetCategory {
  /** 分类名称 */
  name: string;
  /** 分类类型 */
  type: PresetType;
  /** 预设列表 */
  presets: Preset[];
}

/**
 * 预设存储键
 */
export const PRESET_STORAGE_KEY = 'vibeviz_custom_presets';
