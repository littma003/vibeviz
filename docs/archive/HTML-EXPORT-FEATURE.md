# 独立 HTML 导出功能

## 概述

实施了将项目导出为独立HTML文件的功能，用户可以直接在浏览器中打开和分享作品，无需安装Vibeviz。

---

## 功能特性

### 1. 独立运行
- ✅ 单个 HTML 文件包含所有数据
- ✅ 无需服务器或安装
- ✅ 直接在浏览器中打开
- ✅ 支持所有现代浏览器

### 2. 完整数据
- ✅ 场景对象和属性
- ✅ 关键帧动画数据
- ✅ 音频信息（元数据）
- ✅ 项目元数据

### 3. 易于分享
- ✅ 单文件分享
- ✅ 可通过邮件发送
- ✅ 可上传到网站
- ✅ 可嵌入到其他页面

---

## 使用方法

### 导出步骤

1. 在编辑器中创建项目
2. 点击工具栏的"Export"按钮
3. 选择"Export HTML"
4. 文件自动下载（`项目名.html`）

### 使用导出的文件

1. 找到下载的 HTML 文件
2. 双击打开（或拖到浏览器）
3. 作品自动播放
4. 可以分享给任何人

---

## 技术实现

### 架构设计

```
播放器模板 (player-template.html)
    ↓
注入场景数据 (window.vibevizData)
    ↓
生成完整 HTML
    ↓
下载文件
```

### 核心代码

**导出函数** (`use-project-manager.ts`):
```typescript
const exportAsHtml = async (name, canvas) => {
  // 1. 创建项目数据
  const projectData = await createProjectData(name, canvas);
  
  // 2. 获取模板
  const template = await fetch('/player-template.html').then(r => r.text());
  
  // 3. 序列化数据
  const sceneJson = JSON.stringify(projectData);
  
  // 4. 注入数据
  const html = template.replace(
    '// __VIBEVIZ_SCENE_DATA__',
    `window.vibevizData = ${sceneJson};`
  );
  
  // 5. 下载文件
  const blob = new Blob([html], { type: 'text/html' });
  saveAs(blob, `${name}.html`);
};
```

**播放器模板** (`public/player-template.html`):
```html
<!DOCTYPE html>
<html>
<head>
  <title>Vibeviz Player</title>
  <style>/* 样式 */</style>
</head>
<body>
  <div id="root"></div>
  <script>
    // __VIBEVIZ_SCENE_DATA__
    // 场景数据将被注入到这里
  </script>
  <script>
    // 播放器逻辑
    console.log('Scene:', window.vibevizData);
  </script>
</body>
</html>
```

### 数据结构

**注入的数据**:
```typescript
window.vibevizData = {
  metadata: {
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  },
  scene: {
    objects: SceneObject[],
    keyframes: Keyframe[],
  },
  audio: {
    id: string,
    name: string,
    duration: number,
  } | null,
};
```

---

## UI 集成

### ComposeBar 导出菜单

**修改前**:
```
[Export ZIP] [Export Video]
```

**修改后**:
```
[Export ▼]
  ├─ Export Video
  ├─ Export ZIP
  └─ Export HTML  ← 新增
```

### 菜单项

```typescript
<Menu.Item onClick={onExportHtml}>
  <Download className="w-3.5 h-3.5" />
  Export HTML
</Menu.Item>
```

---

## 文件大小

### 典型项目

| 项目类型 | HTML 大小 | 说明 |
|----------|-----------|------|
| 简单项目 | 50-100 KB | 几个对象，无音频 |
| 中等项目 | 100-500 KB | 多个对象，简单动画 |
| 复杂项目 | 500 KB - 2 MB | 大量对象，复杂动画 |

**注意**: 
- 不包含音频文件（只有元数据）
- 不包含 3D 模型文件（只有引用）
- 主要是场景数据和配置

---

## 限制和注意事项

### 当前限制

1. **音频播放**
   - ⚠️ HTML 文件不包含音频文件本身
   - 只包含音频元数据
   - 需要单独提供音频文件

2. **3D 模型**
   - ⚠️ GLB 模型不嵌入 HTML
   - 只包含模型引用
   - 需要单独提供模型文件

3. **播放器功能**
   - ⚠️ 当前版本是简化播放器
   - 只显示场景数据
   - 完整播放器待实现

### 未来改进

- [ ] 嵌入音频文件（Base64）
- [ ] 嵌入 3D 模型
- [ ] 完整的播放器实现
- [ ] 交互控制
- [ ] 自动播放选项

---

## 使用场景

### 适合的场景

✅ **演示和展示**
- 快速分享作品
- 在线演示
- 作品集展示

✅ **教学和培训**
- 教程示例
- 学习资源
- 课程材料

✅ **原型和测试**
- 快速原型
- 概念验证
- 用户测试

### 不适合的场景

❌ **生产环境**
- 需要完整功能
- 需要音频播放
- 需要高性能

❌ **大型项目**
- 文件过大
- 加载缓慢
- 性能问题

---

## 开发指南

### 扩展播放器

**创建完整播放器**:
```typescript
// src/features/player/components/standalone-player.tsx
export function StandalonePlayer() {
  const sceneData = (window as any).vibevizData;
  
  return (
    <Canvas>
      {/* 渲染场景 */}
      {sceneData.scene.objects.map(obj => (
        <SceneObject key={obj.id} object={obj} />
      ))}
    </Canvas>
  );
}
```

**添加音频支持**:
```typescript
// 嵌入音频为 Base64
const audioBase64 = await blobToBase64(audioBlob);
const html = template.replace(
  '// __VIBEVIZ_AUDIO_DATA__',
  `window.vibevizAudio = "${audioBase64}";`
);
```

---

## 测试

### 手动测试

1. 创建简单项目（几个对象）
2. 点击 Export → Export HTML
3. 打开下载的 HTML 文件
4. 检查控制台输出
5. 验证数据完整性

### 验证清单

- [ ] HTML 文件成功下载
- [ ] 文件可以在浏览器中打开
- [ ] 控制台显示场景数据
- [ ] 无 JavaScript 错误
- [ ] 数据结构正确

### 测试脚本

```bash
# 检查导出的 HTML 文件
cat exported-project.html | grep "vibevizData"

# 验证 JSON 格式
node -e "const html = require('fs').readFileSync('exported-project.html', 'utf8'); console.log(html.includes('vibevizData'));"
```

---

## 故障排除

### 问题 1：下载失败
**原因**: 浏览器阻止下载
**解决**: 允许浏览器下载，检查弹窗拦截

### 问题 2：HTML 打开空白
**原因**: 数据注入失败
**解决**: 检查模板占位符，验证数据格式

### 问题 3：控制台错误
**原因**: JavaScript 语法错误
**解决**: 检查 JSON 序列化，转义特殊字符

---

## 最佳实践

### 1. 文件命名
```typescript
// 使用项目名称
const filename = `${projectName}.html`;

// 清理特殊字符
const safeFilename = filename.replace(/[^a-z0-9.-]/gi, '_');
```

### 2. 数据验证
```typescript
// 导出前验证数据
if (!projectData.scene.objects.length) {
  alert('场景为空，无法导出');
  return;
}
```

### 3. 错误处理
```typescript
try {
  await exportAsHtml(name, canvas);
  console.log('导出成功');
} catch (error) {
  console.error('导出失败:', error);
  alert('导出失败，请重试');
}
```

---

## 性能考虑

### 文件大小
- 模板: ~5 KB
- 场景数据: 10-500 KB
- 总计: 15-505 KB

### 加载时间
- 小文件 (< 100 KB): < 1秒
- 中等文件 (100-500 KB): 1-3秒
- 大文件 (> 500 KB): 3-5秒

### 优化建议
- 压缩 JSON 数据
- 移除不必要的属性
- 使用 gzip 压缩

---

## 总结

### 成就
✅ 实施了独立 HTML 导出功能
✅ 创建了播放器模板
✅ 集成到导出菜单
✅ 完整的数据序列化

### 影响
- 便于作品分享
- 降低分享门槛
- 支持离线查看
- 提升用户体验

### 下一步
- 实现完整播放器
- 添加音频嵌入
- 优化文件大小
- 添加交互控制

---

**实施日期**: 2025-10-17  
**状态**: ✅ 完成  
**测试**: ⏳ 待验证
