# Vibeviz 🎵✨

**一款专业、开源的音频反应式3D场景编辑器。**

Vibeviz 利用现代 Web 技术（Next.js, React Three Fiber, WebGPU），让您能够轻松创作出令人惊叹的、与音乐同步的3D视觉艺术作品。无论是为您的音乐创建MV，还是进行现场表演的视觉设计，Vibeviz 都能提供强大而直观的创作工具。

[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![WebGPU](https://img.shields.io/badge/WebGPU-TSL-green.svg)](https://threejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.md)

---

## 🚀 快速上手

我们为不同需求的用户提供了清晰的指引。

### 🎨 对于创作者 (Users)

如果您想立即开始创作，请按以下步骤操作：

1.  **安装依赖**:
    ```bash
    pnpm install
    ```
2.  **启动应用**:
    ```bash
    pnpm dev
    ```
3.  **开始创作**:
    在浏览器中打开 `http://localhost:3000/editor`，尽情挥洒您的创意！

> **想要了解如何使用编辑器？** 请查阅我们的 **[用户手册](docs/USER_MANUAL.md)**。

### 💻 对于开发者 (Developers)

如果您希望为 Vibeviz 贡献代码或进行二次开发：

1.  **Fork & Clone**: Fork 本仓库并克隆到本地。
2.  **安装依赖**:
    ```bash
    pnpm install
    ```
3.  **启动开发服务**:
    ```bash
    pnpm dev
    ```
4.  **开始编码**:
    项目入口位于 `src/app/editor/page.tsx`。我们欢迎任何形式的贡献！

> **想深入了解项目架构和贡献指南？** 请从 **[开发者文档](docs/DEVELOPER_GUIDE.md)** 开始。

---

## ✨ 核心功能

*   **🎵 音频驱动**: 自动分析音频波形，将视觉元素与音乐节奏精准同步。
*   **🎬 实时3D编辑**: 提供包含场景树、属性检查器和时间轴的专业编辑界面。
*   **🚀 高性能渲染**: 基于 WebGPU 和 TSL（Three.js Shader Language），实现顶尖的实时渲染性能。
*   **📦 预设库系统**: 内置丰富的材质和灯光预设，并支持保存自定义预设，加速您的创作流程。
*   **导出与分享**: 支持将您的作品导出为独立的 `.html` 文件或优化的 `.zip` 项目包，轻松与他人分享。
*   **📈 性能分析**: 内置实时性能监控器，帮助您在创作时优化场景。

---

## 🛠️ 主要技术栈

*   **框架**: [Next.js 15](https://nextjs.org/)
*   **3D渲染**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber), [Three.js (WebGPU)](https://threejs.org/)
*   **音频处理**: [Tone.js](https://tonejs.github.io/)
*   **动画**: [Anime.js](https://animejs.com/)
*   **状态管理**: [Jotai](https://jotai.org/)
*   **UI**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/)
*   **类型安全**: 100% [TypeScript](https://www.typescriptlang.org/)

---

## 📚 项目文档

为了保持根目录的整洁，我们将详细文档统一存放在 `docs/` 目录下。

| 文档 | 描述 |
| :--- | :--- |
| **[用户手册](docs/USER_MANUAL.md)** | 📖 学习如何使用 Vibeviz 编辑器的功能。 |
| **[开发者指南](docs/DEVELOPER_GUIDE.md)** | 🏗️ 深入了解项目架构、模块设计和贡献流程。 |
| **[贡献指南](docs/CONTRIBUTING.md)** | 🤝 了解如何为项目贡献代码或提出建议。 |
| **[开发归档](docs/archive/)** | 🗄️ 存放项目的历史开发日志、测试报告和规划文档。 |

---

## 🤝 如何贡献

我们非常欢迎社区的贡献！无论是提交 Bug 报告、功能建议还是代码 Pull Request。

请在开始前阅读我们的 **[贡献指南](docs/CONTRIBUTING.md)**。

---

## 📝 许可

本项目基于 [MIT License](LICENSE.md) 开源。