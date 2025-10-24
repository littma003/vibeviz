/**
 * 预设选择器组件
 */
'use client';

import { useState, useMemo } from 'react';
import { Save, Trash2, ChevronDown } from 'lucide-react';
import type { Preset, PresetType } from '../types';
import { usePresets } from '../hooks/use-presets';

interface PresetSelectorProps {
  type: PresetType;
  onApply: (presetId: string) => void;
  onSave: (name: string) => void;
}

export function PresetSelector({ type, onApply, onSave }: PresetSelectorProps) {
  const { getBuiltInPresets, getCustomPresets, deletePreset } = usePresets();
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [presetName, setPresetName] = useState('');
  
  // 获取预设列表
  const builtInPresets = useMemo(() => getBuiltInPresets(type), [type, getBuiltInPresets]);
  const customPresets = useMemo(() => getCustomPresets(type), [type, getCustomPresets]);
  
  const handleApplyPreset = (preset: Preset) => {
    onApply(preset.id);
    setIsOpen(false);
  };
  
  const handleSavePreset = () => {
    if (!presetName.trim()) return;
    
    onSave(presetName);
    setPresetName('');
    setIsSaving(false);
  };
  
  const handleDeletePreset = (presetId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这个预设吗？')) {
      deletePreset(presetId);
    }
  };
  
  const getTypeLabel = () => {
    const labels: Record<PresetType, string> = {
      light: '灯光',
      material: '材质',
      postprocessor: '后期处理',
      particle: '粒子',
      camera: '相机',
    };
    return labels[type];
  };
  
  return (
    <div className="space-y-2">
      {/* 预设选择器 */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3 py-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded text-sm text-neutral-200 transition-colors"
        >
          <span>选择{getTypeLabel()}预设</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-neutral-900 border border-neutral-700 rounded shadow-lg max-h-64 overflow-y-auto">
            {/* 内置预设 */}
            {builtInPresets.length > 0 && (
              <div>
                <div className="px-3 py-2 text-xs font-medium text-neutral-500 bg-neutral-800">
                  内置预设
                </div>
                {builtInPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="w-full px-3 py-2 text-left text-sm text-neutral-200 hover:bg-neutral-800 transition-colors"
                  >
                    <div className="font-medium">{preset.name}</div>
                    {preset.description && (
                      <div className="text-xs text-neutral-500 mt-0.5">{preset.description}</div>
                    )}
                  </button>
                ))}
              </div>
            )}
            
            {/* 自定义预设 */}
            {customPresets.length > 0 && (
              <div>
                <div className="px-3 py-2 text-xs font-medium text-neutral-500 bg-neutral-800 border-t border-neutral-700">
                  自定义预设
                </div>
                {customPresets.map((preset) => (
                  <div
                    key={preset.id}
                    className="flex items-center justify-between px-3 py-2 hover:bg-neutral-800 transition-colors group"
                  >
                    <button
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className="flex-1 text-left text-sm text-neutral-200"
                    >
                      <div className="font-medium">{preset.name}</div>
                      {preset.description && (
                        <div className="text-xs text-neutral-500 mt-0.5">{preset.description}</div>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeletePreset(preset.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-neutral-500 hover:text-red-500 transition-all"
                      title="删除预设"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {builtInPresets.length === 0 && customPresets.length === 0 && (
              <div className="px-3 py-4 text-center text-sm text-neutral-500">
                暂无预设
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* 保存预设 */}
      <div>
        {!isSaving ? (
          <button
            type="button"
            onClick={() => setIsSaving(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded text-sm text-neutral-200 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            保存为预设
          </button>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder="预设名称"
              className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-emerald-600"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSavePreset();
                if (e.key === 'Escape') setIsSaving(false);
              }}
            />
            <button
              type="button"
              onClick={handleSavePreset}
              disabled={!presetName.trim()}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-neutral-800 disabled:text-neutral-600 text-white rounded text-sm transition-colors"
            >
              保存
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSaving(false);
                setPresetName('');
              }}
              className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded text-sm transition-colors"
            >
              取消
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
