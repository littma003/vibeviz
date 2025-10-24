/**
 * Canvas 和视口状态管理
 */
import { atom } from 'jotai';

/**
 * 性能监控器可见性状态
 */
export const isPerformanceMonitorVisibleAtom = atom<boolean>(false);

/**
 * 切换性能监控器可见性
 */
export const togglePerformanceMonitorAtom = atom(
  (get) => get(isPerformanceMonitorVisibleAtom),
  (get, set) => {
    const current = get(isPerformanceMonitorVisibleAtom);
    set(isPerformanceMonitorVisibleAtom, !current);
  }
);
