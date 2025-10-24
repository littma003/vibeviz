/**
 * 历史记录和撤销/重做系统
 * 导出所有公共API
 */

// 类型
export type { Command, CommandManagerConfig, HistoryState } from './types';

// 命令基类
export { BaseCommand } from './commands/base-command';

// 具体命令
export { PropertyChangeCommand } from './commands/property-change-command';
export {
  CreateObjectCommand,
  DeleteObjectCommand,
  BatchCommand,
} from './commands/scene-object-command';

// 命令管理器
export { CommandManager, getCommandManager } from './command-manager';

// React Hooks
export { useCommandManager, useUndoRedoShortcuts } from './hooks/use-command-manager';

// UI 组件
export { UndoRedoButtons } from './components/undo-redo-buttons';
export { HistoryPanel } from './components/history-panel';
