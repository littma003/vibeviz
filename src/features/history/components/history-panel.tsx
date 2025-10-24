/**
 * 历史记录面板组件
 * 显示完整的撤销/重做历史记录
 */
'use client';

import { useState } from 'react';
import { History, ChevronDown, ChevronUp } from 'lucide-react';
import { useCommandManager } from '../hooks/use-command-manager';
import { isFeatureEnabled } from '@/config/feature-flags';

interface HistoryPanelProps {
  className?: string;
  maxItems?: number;
}

export function HistoryPanel({
  className = '',
  maxItems = 20,
}: HistoryPanelProps) {
  const { getUndoDescriptions, getRedoDescriptions, historySize } = useCommandManager();
  const [isExpanded, setIsExpanded] = useState(false);
  
  // 如果特性开关关闭，不显示组件
  if (!isFeatureEnabled('UNDO_REDO')) {
    return null;
  }
  
  const undoList = getUndoDescriptions().slice(-maxItems).reverse();
  const redoList = getRedoDescriptions().slice(-maxItems).reverse();
  
  return (
    <div className={`bg-neutral-900 border border-neutral-800 rounded-lg ${className}`}>
      {/* 标题栏 */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-2 hover:bg-neutral-800 transition-colors"
      >
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-neutral-400" />
          <span className="text-sm font-medium text-neutral-200">
            历史记录
          </span>
          <span className="text-xs text-neutral-500">
            ({historySize})
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-neutral-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-neutral-400" />
        )}
      </button>
      
      {/* 历史记录列表 */}
      {isExpanded && (
        <div className="border-t border-neutral-800 max-h-96 overflow-y-auto">
          {/* 重做列表 */}
          {redoList.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-neutral-500 px-2 py-1">
                可重做
              </div>
              {redoList.map((description, index) => (
                <div
                  key={`redo-${index}`}
                  className="px-2 py-1.5 text-sm text-neutral-400 hover:bg-neutral-800 rounded cursor-pointer"
                >
                  {description}
                </div>
              ))}
            </div>
          )}
          
          {/* 当前状态分隔线 */}
          {undoList.length > 0 && redoList.length > 0 && (
            <div className="border-t border-emerald-600/30 mx-2" />
          )}
          
          {/* 撤销列表 */}
          {undoList.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-neutral-500 px-2 py-1">
                可撤销
              </div>
              {undoList.map((description, index) => (
                <div
                  key={`undo-${index}`}
                  className="px-2 py-1.5 text-sm text-neutral-200 hover:bg-neutral-800 rounded cursor-pointer"
                >
                  {description}
                </div>
              ))}
            </div>
          )}
          
          {/* 空状态 */}
          {undoList.length === 0 && redoList.length === 0 && (
            <div className="p-4 text-center text-sm text-neutral-500">
              暂无历史记录
            </div>
          )}
        </div>
      )}
    </div>
  );
}
