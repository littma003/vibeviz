/**
 * 命令管理器
 * 管理命令的执行、撤销和重做
 */
import type { Command, CommandManagerConfig, HistoryState } from './types';

/**
 * 命令管理器类
 * 单例模式，全局只有一个实例
 */
export class CommandManager {
  private static instance: CommandManager | null = null;
  
  private undoStack: Command[] = [];
  private redoStack: Command[] = [];
  private maxHistorySize: number;
  private enableMerging: boolean;
  private mergeTimeWindow: number;
  private listeners: Set<() => void> = new Set();
  
  private constructor(config: CommandManagerConfig = {}) {
    this.maxHistorySize = config.maxHistorySize || 100;
    this.enableMerging = config.enableMerging !== false;
    this.mergeTimeWindow = config.mergeTimeWindow || 1000;
  }
  
  /**
   * 获取命令管理器实例
   */
  static getInstance(config?: CommandManagerConfig): CommandManager {
    if (!CommandManager.instance) {
      CommandManager.instance = new CommandManager(config);
    }
    return CommandManager.instance;
  }
  
  /**
   * 重置命令管理器（主要用于测试）
   */
  static reset(): void {
    CommandManager.instance = null;
  }
  
  /**
   * 执行命令
   */
  execute(command: Command): void {
    // 尝试与最后一个命令合并
    if (this.enableMerging && this.undoStack.length > 0) {
      const lastCommand = this.undoStack[this.undoStack.length - 1];
      
      if (
        'canMergeWith' in lastCommand &&
        typeof lastCommand.canMergeWith === 'function' &&
        lastCommand.canMergeWith(command)
      ) {
        // 合并命令
        if ('mergeWith' in lastCommand && typeof lastCommand.mergeWith === 'function') {
          lastCommand.mergeWith(command);
          this.notifyListeners();
          return;
        }
      }
    }
    
    // 执行命令
    command.execute();
    
    // 添加到撤销栈
    this.undoStack.push(command);
    
    // 清空重做栈
    this.redoStack = [];
    
    // 限制历史记录大小
    if (this.undoStack.length > this.maxHistorySize) {
      this.undoStack.shift();
    }
    
    this.notifyListeners();
  }
  
  /**
   * 撤销上一个命令
   */
  undo(): boolean {
    if (this.undoStack.length === 0) {
      return false;
    }
    
    const command = this.undoStack.pop()!;
    command.undo();
    this.redoStack.push(command);
    
    this.notifyListeners();
    return true;
  }
  
  /**
   * 重做上一个被撤销的命令
   */
  redo(): boolean {
    if (this.redoStack.length === 0) {
      return false;
    }
    
    const command = this.redoStack.pop()!;
    command.execute();
    this.undoStack.push(command);
    
    this.notifyListeners();
    return true;
  }
  
  /**
   * 清空所有历史记录
   */
  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
    this.notifyListeners();
  }
  
  /**
   * 获取当前历史状态
   */
  getState(): HistoryState {
    return {
      undoStack: [...this.undoStack],
      redoStack: [...this.redoStack],
      canUndo: this.undoStack.length > 0,
      canRedo: this.redoStack.length > 0,
      historySize: this.undoStack.length + this.redoStack.length,
    };
  }
  
  /**
   * 订阅历史状态变化
   */
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    
    // 返回取消订阅函数
    return () => {
      this.listeners.delete(listener);
    };
  }
  
  /**
   * 通知所有监听器
   */
  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }
  
  /**
   * 获取撤销栈的描述列表
   */
  getUndoDescriptions(): string[] {
    return this.undoStack.map(cmd => cmd.getDescription());
  }
  
  /**
   * 获取重做栈的描述列表
   */
  getRedoDescriptions(): string[] {
    return this.redoStack.map(cmd => cmd.getDescription());
  }
}

/**
 * 获取全局命令管理器实例
 */
export function getCommandManager(): CommandManager {
  return CommandManager.getInstance();
}
