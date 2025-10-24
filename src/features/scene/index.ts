/**
 * 场景管理模块
 * 导出所有公共API
 */

// 类型
export type { SceneObject, Keyframe, Transform, Material, Vector3, Color } from './types';

// 状态
export {
  sceneObjectsAtom,
  selectedObjectIdsAtom,
  keyframesAtom,
  selectedObjectsAtom,
  addObjectAtom,
  removeObjectAtom,
  updateObjectAtom,
  addKeyframeAtom,
  removeKeyframeAtom,
} from './state';

// Hooks
export { useSceneOperations } from './hooks/use-scene-operations';

// 组件
export { SceneTree } from './components/scene-tree';

// 工厂函数
export {
  createPrimitive,
  createCamera,
  createWaveformInstancer,
  createWaveformLines,
} from './defaults';
