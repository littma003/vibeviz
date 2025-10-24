/**
 * 历史记录和撤销/重做系统的类型定义
 */

/**
 * 命令接口
 * 所有可撤销的操作都应该实现这个接口
 */
export interface Command {
  /**
   * 执行命令
   */
  execute(): void;
  
  /**
   * 撤销命令
   */
  undo(): void;
  
  /**
   * 获取命令描述（用于显示历史记录）
   */
  getDescription(): string;
  
  /**
   * 命令的唯一标识符
   */
  id: string;
  
  /**
   * 命令执行的时间戳
   */
  timestamp: number;
}

/**
 * 命令管理器配置
 */
export interface CommandManagerConfig {
  /**
   * 最大历史记录数量
   */
  maxHistorySize?: number;
  
  /**
   * 是否启用命令合并（连续的相似命令可以合并）
   */
  enableMerging?: boolean;
  
  /**
   * 命令合并的时间窗口（毫秒）
   */
  mergeTimeWindow?: number;
}

/**
 * 历史记录状态
 */
export interface HistoryState {
  /**
   * 可以撤销的命令列表
   */
  undoStack: Command[];
  
  /**
   * 可以重做的命令列表
   */
  redoStack: Command[];
  
  /**
   * 当前是否可以撤销
   */
  canUndo: boolean;
  
  /**
   * 当前是否可以重做
   */
  canRedo: boolean;
  
  /**
   * 当前历史记录的大小
   */
  historySize: number;
}
