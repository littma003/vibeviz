# 历史记录和撤销/重做系统

## 概述

本模块实现了完整的撤销/重做功能，基于命令模式设计，支持：
- ✅ 撤销/重做任意操作
- ✅ 命令合并（连续的相似操作）
- ✅ 历史记录限制
- ✅ 键盘快捷键（Ctrl+Z / Ctrl+Y）
- ✅ 批量操作
- ✅ React 集成

---

## 快速开始

### 1. 基本使用

```typescript
import { useCommandManager, PropertyChangeCommand } from '@/features/history';

function MyComponent() {
  const { execute, undo, redo, canUndo, canRedo } = useCommandManager();
  
  const handleChange = (newValue: string) => {
    const command = new PropertyChangeCommand(
      myObject,
      'name',
      myObject.name,
      newValue,
      'My Object'
    );
    execute(command);
  };
  
  return (
    <div>
      <button onClick={undo} disabled={!canUndo}>撤销</button>
      <button onClick={redo} disabled={!canRedo}>重做</button>
    </div>
  );
}
```

### 2. 使用UI组件

```typescript
import { UndoRedoButtons, HistoryPanel } from '@/features/history';

function EditorToolbar() {
  return (
    <div>
      <UndoRedoButtons showLabels />
      <HistoryPanel />
    </div>
  );
}
```

### 3. 启用键盘快捷键

```typescript
import { useUndoRedoShortcuts } from '@/features/history';

function App() {
  // 自动绑定 Ctrl+Z 和 Ctrl+Y
  useUndoRedoShortcuts();
  
  return <YourApp />;
}
```

---

## 核心概念

### 命令（Command）

命令是可撤销操作的抽象，每个命令必须实现：
- `execute()` - 执行操作
- `undo()` - 撤销操作
- `getDescription()` - 获取描述

### 命令管理器（CommandManager）

管理命令的执行、撤销和重做，维护两个栈：
- **撤销栈（Undo Stack）** - 已执行的命令
- **重做栈（Redo Stack）** - 已撤销的命令

---

## 内置命令

### PropertyChangeCommand

用于属性修改操作：

```typescript
const command = new PropertyChangeCommand(
  target,           // 目标对象
  'position.x',     // 属性路径（支持嵌套）
  oldValue,         // 旧值
  newValue,         // 新值
  'Cube'           // 对象名称（可选）
);
```

**特性**:
- ✅ 支持嵌套属性路径
- ✅ 自动合并连续修改（1秒内）
- ✅ 类型安全

### CreateObjectCommand

用于创建对象操作：

```typescript
const command = new CreateObjectCommand(
  object,           // 要创建的对象
  addObjectFn,      // 添加对象的函数
  removeObjectFn    // 删除对象的函数
);
```

### DeleteObjectCommand

用于删除对象操作：

```typescript
const command = new DeleteObjectCommand(
  object,           // 要删除的对象
  addObjectFn,      // 添加对象的函数
  removeObjectFn    // 删除对象的函数
);
```

### BatchCommand

用于批量操作：

```typescript
const commands = [
  new PropertyChangeCommand(...),
  new PropertyChangeCommand(...),
];

const batchCommand = new BatchCommand(
  commands,
  '批量修改位置'
);
```

---

## 创建自定义命令

### 方法1：继承 BaseCommand

```typescript
import { BaseCommand } from '@/features/history';

class MyCustomCommand extends BaseCommand {
  private data: any;
  
  constructor(data: any) {
    super();
    this.data = data;
  }
  
  execute(): void {
    // 执行操作
  }
  
  undo(): void {
    // 撤销操作
  }
  
  getDescription(): string {
    return '我的自定义操作';
  }
  
  // 可选：支持命令合并
  canMergeWith(other: MyCustomCommand): boolean {
    return other instanceof MyCustomCommand;
  }
  
  mergeWith(other: MyCustomCommand): void {
    // 合并逻辑
  }
}
```

### 方法2：实现 Command 接口

```typescript
import type { Command } from '@/features/history';
import { nanoid } from 'nanoid';

class SimpleCommand implements Command {
  public readonly id: string;
  public readonly timestamp: number;
  
  constructor() {
    this.id = nanoid();
    this.timestamp = Date.now();
  }
  
  execute(): void {
    // 执行操作
  }
  
  undo(): void {
    // 撤销操作
  }
  
  getDescription(): string {
    return '简单操作';
  }
}
```

---

## API 参考

### useCommandManager()

返回命令管理器的 React Hook。

**返回值**:
```typescript
{
  execute: (command: Command) => void;
  undo: () => boolean;
  redo: () => boolean;
  clear: () => void;
  canUndo: boolean;
  canRedo: boolean;
  historySize: number;
  getUndoDescriptions: () => string[];
  getRedoDescriptions: () => string[];
}
```

### useUndoRedoShortcuts()

自动绑定键盘快捷键的 Hook。

**快捷键**:
- `Ctrl+Z` / `Cmd+Z` - 撤销
- `Ctrl+Y` / `Cmd+Shift+Z` - 重做

### CommandManager

命令管理器类（单例）。

**方法**:
- `getInstance(config?)` - 获取实例
- `execute(command)` - 执行命令
- `undo()` - 撤销
- `redo()` - 重做
- `clear()` - 清空历史
- `getState()` - 获取状态
- `subscribe(listener)` - 订阅变化

**配置**:
```typescript
{
  maxHistorySize?: number;      // 最大历史记录数（默认100）
  enableMerging?: boolean;       // 启用命令合并（默认true）
  mergeTimeWindow?: number;      // 合并时间窗口（默认1000ms）
}
```

---

## 组件参考

### UndoRedoButtons

撤销/重做按钮组件。

**Props**:
```typescript
{
  className?: string;
  showLabels?: boolean;      // 显示文字标签
  showTooltips?: boolean;    // 显示提示信息
}
```

### HistoryPanel

历史记录面板组件。

**Props**:
```typescript
{
  className?: string;
  maxItems?: number;         // 最多显示的历史记录数
}
```

---

## 最佳实践

### 1. 命令粒度

✅ **推荐**：每个用户操作对应一个命令
```typescript
// 用户拖动对象 -> 一个 PropertyChangeCommand
```

❌ **不推荐**：每个属性变化都创建命令
```typescript
// 拖动过程中每帧都创建命令 -> 太多命令
```

### 2. 命令合并

对于连续的相似操作，实现命令合并：

```typescript
canMergeWith(other: Command): boolean {
  return (
    other instanceof PropertyChangeCommand &&
    this.target === other.target &&
    this.propertyPath === other.propertyPath &&
    other.timestamp - this.timestamp < 1000
  );
}
```

### 3. 批量操作

使用 BatchCommand 包装多个相关操作：

```typescript
const commands = objects.map(obj => 
  new PropertyChangeCommand(obj, 'visible', true, false)
);

execute(new BatchCommand(commands, '隐藏所有对象'));
```

### 4. 内存管理

设置合理的历史记录限制：

```typescript
CommandManager.getInstance({
  maxHistorySize: 50  // 根据应用需求调整
});
```

---

## 特性开关

撤销/重做功能通过特性开关控制：

```typescript
// .env.local
NEXT_PUBLIC_ENABLE_UNDO_REDO=true
```

```typescript
// feature-flags.ts
export const featureFlags = {
  UNDO_REDO: process.env.NEXT_PUBLIC_ENABLE_UNDO_REDO === 'true',
};
```

---

## 测试

### 单元测试示例

```typescript
import { CommandManager, PropertyChangeCommand } from '@/features/history';

describe('PropertyChangeCommand', () => {
  it('should execute and undo correctly', () => {
    const obj = { value: 10 };
    const command = new PropertyChangeCommand(obj, 'value', 10, 20);
    
    command.execute();
    expect(obj.value).toBe(20);
    
    command.undo();
    expect(obj.value).toBe(10);
  });
});

describe('CommandManager', () => {
  beforeEach(() => {
    CommandManager.reset();
  });
  
  it('should undo and redo commands', () => {
    const manager = CommandManager.getInstance();
    const obj = { value: 10 };
    const command = new PropertyChangeCommand(obj, 'value', 10, 20);
    
    manager.execute(command);
    expect(obj.value).toBe(20);
    
    manager.undo();
    expect(obj.value).toBe(10);
    
    manager.redo();
    expect(obj.value).toBe(20);
  });
});
```

---

## 故障排除

### 问题：撤销后状态不正确

**原因**：命令的 undo() 方法实现不正确

**解决**：确保 undo() 完全恢复到执行前的状态

### 问题：内存占用过高

**原因**：历史记录太多

**解决**：减小 maxHistorySize 或实现命令合并

### 问题：快捷键不工作

**原因**：未调用 useUndoRedoShortcuts()

**解决**：在应用根组件中调用该 Hook

---

## 未来改进

- [ ] 支持命令序列化（保存/加载历史）
- [ ] 支持分支历史（树状历史）
- [ ] 添加历史记录搜索
- [ ] 支持命令预览
- [ ] 添加性能监控

---

## 相关文档

- [SAFE-UPGRADE-STRATEGY.md](../../../SAFE-UPGRADE-STRATEGY.md) - 安全升级策略
- [IMPLEMENTATION-PROGRESS.md](../../../IMPLEMENTATION-PROGRESS.md) - 实施进度
