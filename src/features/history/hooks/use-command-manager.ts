/**
 * 命令管理器 React Hook
 * 提供撤销/重做功能的 React 集成
 */
import { useEffect, useState, useCallback } from 'react';
import { getCommandManager } from '../command-manager';
import type { Command, HistoryState } from '../types';

/**
 * 使用命令管理器的 Hook
 * 提供撤销、重做和历史状态
 */
export function useCommandManager() {
  const commandManager = getCommandManager();
  const [historyState, setHistoryState] = useState<HistoryState>(
    commandManager.getState()
  );
  
  // 订阅历史状态变化
  useEffect(() => {
    const unsubscribe = commandManager.subscribe(() => {
      setHistoryState(commandManager.getState());
    });
    
    return unsubscribe;
  }, [commandManager]);
  
  // 执行命令
  const execute = useCallback((command: Command) => {
    commandManager.execute(command);
  }, [commandManager]);
  
  // 撤销
  const undo = useCallback(() => {
    return commandManager.undo();
  }, [commandManager]);
  
  // 重做
  const redo = useCallback(() => {
    return commandManager.redo();
  }, [commandManager]);
  
  // 清空历史
  const clear = useCallback(() => {
    commandManager.clear();
  }, [commandManager]);
  
  // 获取撤销描述列表
  const getUndoDescriptions = useCallback(() => {
    return commandManager.getUndoDescriptions();
  }, [commandManager]);
  
  // 获取重做描述列表
  const getRedoDescriptions = useCallback(() => {
    return commandManager.getRedoDescriptions();
  }, [commandManager]);
  
  return {
    execute,
    undo,
    redo,
    clear,
    canUndo: historyState.canUndo,
    canRedo: historyState.canRedo,
    historySize: historyState.historySize,
    getUndoDescriptions,
    getRedoDescriptions,
  };
}

/**
 * 使用键盘快捷键的 Hook
 * 自动绑定 Ctrl+Z 和 Ctrl+Y
 */
export function useUndoRedoShortcuts() {
  const { undo, redo, canUndo, canRedo } = useCommandManager();
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl+Z 或 Cmd+Z (Mac)
      if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
        if (canUndo) {
          event.preventDefault();
          undo();
        }
      }
      
      // Ctrl+Y 或 Cmd+Shift+Z (Mac)
      if (
        ((event.ctrlKey || event.metaKey) && event.key === 'y') ||
        ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'z')
      ) {
        if (canRedo) {
          event.preventDefault();
          redo();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [undo, redo, canUndo, canRedo]);
}
