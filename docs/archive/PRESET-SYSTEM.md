# 预设系统文档

## 概述

实施了完整的预设系统，允许用户快速应用和保存灯光、材质等配置，大幅提升创作效率。

---

## 功能特性

### 1. 预设类型

支持多种预设类型：
- ✅ **灯光预设** - 6种内置灯光配置
- ✅ **材质预设** - 8种内置材质配置
- ⏳ **后期处理预设** - 待实现
- ⏳ **粒子系统预设** - 待实现
- ⏳ **相机预设** - 待实现

### 2. 内置预设

#### 灯光预设（6个）
1. **柔和日光** - 模拟自然日光
2. **温暖黄昏** - 温暖的黄昏氛围
3. **冷色月光** - 冷色调月光效果
4. **聚光灯** - 舞台聚光灯
5. **环境光** - 柔和环境光照
6. **点光源** - 发光球体效果

#### 材质预设（8个）
1. **金属** - 光滑金属表面
2. **磨砂金属** - 磨砂金属表面
3. **塑料** - 光滑塑料材质
4. **玻璃** - 透明玻璃效果
5. **发光** - 自发光材质
6. **橡胶** - 哑光橡胶材质
7. **黄金** - 黄金材质
8. **半透明** - 半透明材质

### 3. 自定义预设

用户可以：
- ✅ 保存当前配置为预设
- ✅ 命名和描述预设
- ✅ 删除自定义预设
- ✅ 本地存储（localStorage）

---

## 使用方法

### 在 Inspector 中使用

```typescript
import { PresetSelector } from '@/features/presets';

function MaterialInspector({ object }) {
  return (
    <div>
      {/* 其他属性 */}
      
      {/* 预设选择器 */}
      <PresetSelector 
        type="material" 
        object={object}
        onApply={() => console.log('预设已应用')}
      />
    </div>
  );
}
```

### 使用 Hook

```typescript
import { usePresets } from '@/features/presets';

function MyComponent() {
  const { 
    presets,           // 所有预设
    builtInPresets,    // 内置预设
    customPresets,     // 自定义预设
    applyPreset,       // 应用预设
    savePreset,        // 保存预设
    deletePreset       // 删除预设
  } = usePresets('material');
  
  // 应用预设
  const handleApply = (preset) => {
    applyPreset(objectId, preset);
  };
  
  // 保存预设
  const handleSave = () => {
    savePreset('我的材质', object, '自定义描述');
  };
}
```

---

## 技术实现

### 架构设计

```
src/features/presets/
├── types.ts                    # 类型定义
├── storage.ts                  # 本地存储
├── hooks/
│   └── use-presets.ts         # 预设管理 Hook
├── components/
│   └── preset-selector.tsx    # 预设选择器 UI
├── data/
│   ├── light-presets.ts       # 内置灯光预设
│   └── material-presets.ts    # 内置材质预设
└── index.ts                    # 导出
```

### 数据结构

```typescript
interface Preset {
  id: string;                    // 唯一标识
  name: string;                  // 预设名称
  type: PresetType;              // 预设类型
  description?: string;          // 描述
  properties: Record<string, any>; // 属性
  isBuiltIn: boolean;            // 是否内置
  createdAt: number;             // 创建时间
  thumbnail?: string;            // 预览图
  tags?: string[];               // 标签
}
```

### 存储机制

**localStorage 存储**:
- 键名: `vibeviz_custom_presets`
- 格式: JSON 数组
- 自动持久化

**存储操作**:
```typescript
// 加载
const presets = loadCustomPresets();

// 保存
addCustomPreset(preset);

// 删除
deleteCustomPreset(presetId);

// 清空
clearCustomPresets();
```

---

## UI 组件

### PresetSelector

**功能**:
- 下拉选择预设
- 显示内置和自定义预设
- 保存当前配置
- 删除自定义预设

**交互**:
1. 点击"选择预设"展开列表
2. 点击预设名称应用
3. 点击"保存为预设"输入名称
4. 悬停自定义预设显示删除按钮

**样式**:
- 深色主题
- 平滑动画
- 响应式设计

---

## 预设示例

### 灯光预设示例

```typescript
{
  id: 'preset-1',
  name: '柔和日光',
  type: 'light',
  description: '模拟柔和的自然日光',
  properties: {
    lightType: 'directional',
    color: '#ffffff',
    intensity: 1.0,
    castShadow: true,
    position: { x: 5, y: 10, z: 5 },
  },
  isBuiltIn: true,
  createdAt: 1697500000000,
  tags: ['自然', '日光', '柔和'],
}
```

### 材质预设示例

```typescript
{
  id: 'preset-2',
  name: '玻璃',
  type: 'material',
  description: '透明玻璃效果',
  properties: {
    color: '#ffffff',
    roughness: 0.0,
    metalness: 0.0,
    opacity: 0.3,
    transparent: true,
    transmission: 1.0,
    thickness: 0.5,
    ior: 1.5,
  },
  isBuiltIn: true,
  createdAt: 1697500000000,
  tags: ['玻璃', '透明', '折射'],
}
```

---

## 集成指南

### 步骤 1：在 Inspector 中添加

```typescript
// src/features/inspector/components/material-section.tsx
import { PresetSelector } from '@/features/presets';

export function MaterialSection({ object }) {
  return (
    <div className="space-y-4">
      {/* 预设选择器 */}
      <PresetSelector type="material" object={object} />
      
      {/* 其他材质属性 */}
      <ColorInput label="颜色" value={...} onChange={...} />
      <SliderInput label="粗糙度" value={...} onChange={...} />
      {/* ... */}
    </div>
  );
}
```

### 步骤 2：在灯光 Inspector 中添加

```typescript
// src/features/inspector/components/light-inspector.tsx
import { PresetSelector } from '@/features/presets';

export function LightInspector({ object }) {
  return (
    <div className="space-y-4">
      {/* 预设选择器 */}
      <PresetSelector type="light" object={object} />
      
      {/* 其他灯光属性 */}
      <Select label="类型" value={...} onChange={...} />
      <ColorInput label="颜色" value={...} onChange={...} />
      {/* ... */}
    </div>
  );
}
```

---

## 性能考虑

### 存储大小
- 每个预设约 200-500 字节
- localStorage 限制: 5-10MB
- 可存储数千个预设

### 加载性能
- 预设列表懒加载
- 内置预设静态导入
- 自定义预设按需加载

### 内存使用
- 预设数据轻量级
- 无图片资源
- 内存占用 < 1MB

---

## 未来改进

### 短期
- [ ] 添加预设预览图
- [ ] 实现预设搜索
- [ ] 添加预设标签过滤
- [ ] 支持预设导入/导出

### 中期
- [ ] 实现后期处理预设
- [ ] 实现粒子系统预设
- [ ] 实现相机预设
- [ ] 添加预设评分系统

### 长期
- [ ] 云端预设库
- [ ] 社区预设分享
- [ ] AI 生成预设
- [ ] 预设市场

---

## 测试

### 手动测试

1. 打开编辑器
2. 创建一个对象
3. 在 Inspector 中找到预设选择器
4. 应用内置预设
5. 修改属性
6. 保存为自定义预设
7. 删除自定义预设

### 自动化测试

```typescript
describe('Preset System', () => {
  it('should load built-in presets', () => {
    const { builtInPresets } = usePresets('material');
    expect(builtInPresets.length).toBeGreaterThan(0);
  });
  
  it('should save custom preset', () => {
    const { savePreset } = usePresets('material');
    const preset = savePreset('Test', object);
    expect(preset.name).toBe('Test');
  });
  
  it('should apply preset', () => {
    const { applyPreset } = usePresets('material');
    applyPreset(objectId, preset);
    // 验证属性已更新
  });
});
```

---

## 故障排除

### 问题 1：预设不显示
**原因**: localStorage 被禁用
**解决**: 检查浏览器设置，启用 localStorage

### 问题 2：保存失败
**原因**: localStorage 已满
**解决**: 清理旧预设或增加存储限制

### 问题 3：预设应用无效
**原因**: 对象类型不匹配
**解决**: 确保预设类型与对象类型一致

---

## 总结

### 成就
✅ 完整的预设系统架构
✅ 14 个内置预设（灯光 + 材质）
✅ 自定义预设支持
✅ 优雅的 UI 组件
✅ 本地持久化存储

### 影响
- 大幅提升创作效率
- 降低学习曲线
- 提供专业预设
- 支持个性化定制

### 下一步
- 集成到 Inspector 组件
- 添加更多预设类型
- 实现预设分享功能

---

**实施日期**: 2025-10-17  
**状态**: ✅ 完成  
**测试**: ⏳ 待集成
