# Vibeviz 开发者指南

本指南为希望深入了解 Vibeviz 项目源码、参与贡献或进行二次开发的开发者提供帮助。

## 核心理念

Vibeviz 采用模块化、功能驱动（Feature-based）的架构。我们力求代码清晰、类型安全，并易于扩展。

-   **模块化**: 每个核心功能（如音频处理、3D画布、属性检查器）都封装在其位于 `src/features/` 的独立目录中。
-   **状态管理**: 我们使用 [Jotai](https://jotai.org/) 进行全局状态管理。Jotai 的原子化模型能有效避免不必要的组件重渲染，特别适合性能敏感的实时应用。
-   **类型安全**: 全项目使用 TypeScript 编写，并开启了 `strict` 模式，以保证代码质量。

## 项目结构

下面是项目关键目录的概览：

```
src/
├── app/                # Next.js 路由 (页面)
│   └── editor/page.tsx # 编辑器主页面
├── components/         # 全局共享的通用UI组件
├── features/           # 核心功能模块
│   ├── audio/          # 音频加载与分析 (Tone.js)
│   ├── canvas/         # 3D 渲染画布 (React Three Fiber)
│   ├── inspector/      # 属性检查器面板
│   ├── presets/        # 预设管理系统
│   ├── project/        # 项目的保存、加载与导出
│   └── ...             # 其他功能模块
├── lib/                # 辅助函数、工具和着色器代码
└── state/              # 全局 Jotai 状态定义
```

## 技术选型

-   **框架**: [Next.js 15 (App Router)](https://nextjs.org/)
-   **3D渲染**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) & [Three.js](https://threejs.org/)
-   **音频处理**: [Tone.js](https://tonejs.github.io/)
-   **状态管理**: [Jotai](https://jotai.org/)
-   **UI**: [Tailwind CSS](https://tailwindcss.com/)

## 如何贡献

我们欢迎任何形式的贡献！请参考我们的 **[贡献指南](CONTRIBUTING.md)** 来了解详细的流程，包括如何提交 Issue 和 Pull Request。

在开始编码前，请确保您已熟悉项目所使用的主要技术。
