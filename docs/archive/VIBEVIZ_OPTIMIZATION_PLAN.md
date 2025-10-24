# Vibeviz 优化计划：导出与工作流

本文档旨在详细规划对 Vibeviz 项目的两大核心领域进行功能增强和优化的具体实施步骤。

## 一、精简导出文件与格式 (Export File & Format Refinement)

### 1.1 优化项目 ZIP 压缩

*   **目标 (Goal):** 在导出项目为 `.zip` 文件时，自动对内部资源进行压缩，以显著减小最终文件体积，使其更易于存储和分享。
*   **具体实施步骤 (Implementation Steps):**
    1.  **创建资源压缩工具函数:**
        *   在 `src/features/project/utils/` 目录下创建一个新文件 `compression.ts`。
        *   在该文件中，创建一个 `compressImage` 函数。此函数接收一个图像 Blob，利用 `createImageBitmap` 和 `OffscreenCanvas` 将其绘制出来，然后使用 `canvas.toBlob('image/webp', 0.8)` 将其转换为高质量的 WebP 格式。WebP 格式在保持良好视觉质量的同时，体积远小于 PNG 或 JPEG。
    2.  **修改导出逻辑:**
        *   在 `src/features/project/hooks/useProjectManager.ts` 文件中找到 `exportProject` 函数。
        *   在将资源（特别是图片）添加到 JSZip 实例之前，调用 `compressImage` 函数进行处理。
        *   对于音频和 3D 模型，由于在浏览器端进行重编码非常消耗资源且复杂，初期我们将提示用户使用已优化的格式（如 Opus, Draco GLB），暂不进行自动转换。
*   **影响范围 (Affected Files/Modules):**
    *   `src/features/project/hooks/useProjectManager.ts`
    *   `src/features/project/utils/compression.ts` (新文件)

### 1.2 增加“导出为独立 HTML”功能

*   **目标 (Goal):** 提供一个新功能，允许用户将他们的可视化作品导出为一个独立的、可交互的 `.html` 文件。这个文件可以被任何人直接在浏览器中打开，无需安装或访问 Vibeviz 应用本身。
*   **具体实施步骤 (Implementation Steps):**
    1.  **创建播放器模板:**
        *   在 `public/` 目录下创建一个 `player-template.html` 文件。此文件将包含一个最小化的 HTML 结构、一个用于挂载 React 应用的 `<div id="root"></div>`，以及一个特殊的占位符 `// __VIBEVIZ_SCENE_DATA__`。
    2.  **创建独立的播放器组件:**
        *   创建一个新的功能目录 `src/features/player/`。
        *   在其中创建一个 `StandalonePlayer.tsx` 组件。这个组件将是一个精简版的 `Viewport`，只负责渲染场景，不包含任何编辑器 UI。它将从 `window.vibevizData` 全局变量中读取场景数据。
    3.  **创建播放器入口:**
        *   在 `src/app/` 目录下创建一个 `player/page.tsx`，用于渲染 `StandalonePlayer` 组件。这将是模板 HTML 所引用的脚本。我们需要调整构建配置，使其能将这个播放器打包成一个独立的 JS 文件。
    4.  **实现导出功能:**
        *   在 `useProjectManager.ts` 中添加一个新的 `exportAsHtml` 函数。
        *   该函数会：
            a. 获取 `player-template.html` 的内容。
            b. 将当前场景数据序列化为 JSON 字符串。
            c. 将模板中的 `// __VIBEVIZ_SCENE_DATA__` 占位符替换为 `window.vibevizData = ${sceneJson};`。
            d. 将最终的 HTML 字符串包装成 Blob，并使用 `file-saver` 保存为 `[项目名].html`。
    5.  **在 UI 中添加入口:**
        *   在 `src/features/compose/compose-bar.tsx` 中，为“导出”按钮的下拉菜单添加“导出为 HTML”选项。
*   **影响范围 (Affected Files/Modules):**
    *   `src/features/project/hooks/useProjectManager.ts`
    *   `src/features/compose/compose-bar.tsx`
    *   `public/player-template.html` (新文件)
    *   `src/features/player/` (新目录)
    *   `src/app/player/page.tsx` (新路由)

## 二、改善创作工作流 (Workflow Improvements)

### 2.1 集成性能分析器

*   **目标 (Goal):** 在编辑器界面中提供一个实时的性能监控器，显示 FPS、内存使用等关键指标，帮助用户在创作时直观地了解其场景的性能开销，避免创建出过于卡顿的作品。
*   **具体实施步骤 (Implementation Steps):**
    1.  **创建状态管理:**
        *   在 `src/features/canvas/state.ts` (或一个更通用的 UI 状态文件) 中，使用 Jotai 创建一个 `isPerformanceMonitorVisibleAtom` atom，默认值为 `false`。
    2.  **在 Viewport 中添加组件:**
        *   在 `src/features/canvas/components/viewport.tsx` 中，导入 `@react-three/drei` 的 `<Stats>` 组件。
        *   根据 `isPerformanceMonitorVisibleAtom` 的值，条件性地渲染 `<Stats />` 组件。
    3.  **在 UI 中添加开关:**
        *   在 `src/features/compose/compose-bar.tsx` 中，添加一个新的图标按钮（例如一个速度计图标）。
        *   该按钮的功能是切换 `isPerformanceMonitorVisibleAtom` 的布尔值。
*   **影响范围 (Affected Files/Modules):**
    *   `src/features/canvas/components/viewport.tsx`
    *   `src/features/compose/compose-bar.tsx`
    *   `src/features/canvas/state.ts` (或其他状态文件)

### 2.2 建立预设库

*   **目标 (Goal):** 为灯光、材质、后期处理效果等提供一个预设系统。用户可以快速应用内置的高质量预设，也可以将自己调整好的参数保存为新的预设，以加速创作流程。
*   **具体实施步骤 (Implementation Steps):**
    1.  **定义数据结构和存储:**
        *   创建一个新目录 `src/features/presets/`。
        *   在 `presets/types.ts` 中定义预设的数据结构，例如 `interface Preset { id: string; name: string; type: 'light' | 'material'; properties: Record<string, any>; }`。
        *   在 `presets/storage.ts` 中实现使用 `localStorage` 来存储和读取用户自定义预设的逻辑。内置预设可以作为 JSON 文件直接存放在代码库中。
    2.  **创建预设管理 Hook:**
        *   在 `presets/hooks/usePresets.ts` 中创建一个自定义 Hook，它负责：
            a. 根据类型（如 'light'）加载内置预设和自定义预设。
            b. 提供 `applyPreset(objectId, preset)` 函数，该函数会更新场景中对应对象的属性。
            c. 提供 `savePreset(name, object)` 函数，该函数会从当前对象提取属性并保存为新的预设。
    3.  **集成到 Inspector UI:**
        *   在 `src/features/inspector/components/` 下的各个具体检查器中（如 `LightInspector.tsx`）。
        *   使用 `usePresets` Hook。
        *   添加一个新的 UI 部分，包含一个下拉菜单用于选择和应用预设，以及一个“保存为预设”的按钮和输入框。
*   **影响范围 (Affected Files/Modules):**
    *   `src/features/inspector/components/*` (多个检查器文件)
    *   `src/features/presets/` (新目录)
    *   `src/features/scene/state.ts` (可能需要新的 action 来应用预设)
