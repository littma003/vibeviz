/**
 * 撤销/重做按钮组件
 * 提供撤销和重做操作的UI控件
 */
'use client';

import { Undo2, Redo2 } from 'lucide-react';
import { useCommandManager } from '../hooks/use-command-manager';
import { isFeatureEnabled } from '@/config/feature-flags';

interface UndoRedoButtonsProps {
  className?: string;
  showLabels?: boolean;
  showTooltips?: boolean;
}

export function UndoRedoButtons({
  className = '',
  showLabels = false,
  showTooltips = true,
}: UndoRedoButtonsProps) {
  const { undo, redo, canUndo, canRedo, getUndoDescriptions, getRedoDescriptions } = useCommandManager();
  
  // 如果特性开关关闭，不显示组件
  if (!isFeatureEnabled('UNDO_REDO')) {
    return null;
  }
  
  const undoTooltip = canUndo
    ? `撤销: ${getUndoDescriptions().slice(-1)[0]} (Ctrl+Z)`
    : '无法撤销';
  
  const redoTooltip = canRedo
    ? `重做: ${getRedoDescriptions().slice(-1)[0]} (Ctrl+Y)`
    : '无法重做';
  
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* 撤销按钮 */}
      <button
        type="button"
        onClick={undo}
        disabled={!canUndo}
        title={showTooltips ? undoTooltip : undefined}
        className={`
          flex items-center gap-1.5 px-2.5 py-1.5 rounded
          transition-colors
          ${canUndo
            ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100'
            : 'bg-neutral-900 text-neutral-600 cursor-not-allowed'
          }
        `}
      >
        <Undo2 className="w-4 h-4" />
        {showLabels && <span className="text-sm">撤销</span>}
      </button>
      
      {/* 重做按钮 */}
      <button
        type="button"
        onClick={redo}
        disabled={!canRedo}
        title={showTooltips ? redoTooltip : undefined}
        className={`
          flex items-center gap-1.5 px-2.5 py-1.5 rounded
          transition-colors
          ${canRedo
            ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100'
            : 'bg-neutral-900 text-neutral-600 cursor-not-allowed'
          }
        `}
      >
        <Redo2 className="w-4 h-4" />
        {showLabels && <span className="text-sm">重做</span>}
      </button>
    </div>
  );
}
