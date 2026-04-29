# macOS Virtual Desktop Simulator + Minecraft

> 一个运行在浏览器页面中的 **macOS 风格虚拟桌面模拟器**，内置 Minecraft 风格 Voxel 游戏。

---

## 📌 项目定位

**本项目不是真实操作系统，不替代 macOS。**

这是一个运行在单一 Web 页面（未来可打包为桌面 App 窗口）中的 macOS 风格虚拟桌面模拟器。所有系统能力（文件系统、窗口管理、进程管理）均为前端模拟实现。

---

## ✨ 核心特性

- 🖥️ **macOS 风格虚拟桌面**：桌面、壁纸、图标
- 📌 **Dock 程序坞**：底部固定、毛玻璃背景、鱼眼放大、运行指示器
- 🪟 **虚拟窗口管理器**：拖拽、缩放、最小化、最大化、关闭
- 📁 **Finder 风格文件浏览**：虚拟文件系统、图标/列表视图
- 🎮 **Minecraft 游戏**：作为虚拟桌面中的 App 运行在窗口内
- 🚀 **Launchpad**：全屏应用网格展示
- ⚙️ **系统偏好设置**：壁纸、外观、Dock 设置

---

## 🏗️ 技术栈

| 类别 | 选型 |
|------|------|
| 语言 | TypeScript |
| 框架 | React 18 |
| 样式 | Tailwind CSS + CSS Modules |
| 状态管理 | Zustand |
| 构建工具 | Vite |
| 游戏引擎 | Three.js + @react-three/fiber |
| 测试 | Vitest + React Testing Library |

---

## 🚀 快速开始

```bash
# 克隆项目
git clone <repo-url>
cd macos

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

浏览器打开 `http://localhost:5173` 即可看到虚拟桌面。

---

## 📁 项目结构

```
macos/
├── claude.md                    # 项目宪法（Agent 协作约束）
├── README.md                    # 本文件
├── docs/                        # 项目文档
│   ├── prd.md                   # 产品需求文档
│   ├── app_flow.md              # 应用流程
│   ├── frontend_guideline.md    # 前端开发规范
│   ├── backend_structure.md     # 后端架构
│   ├── tech_stack.md            # 技术栈
│   ├── implementation_plan.md   # 实施计划
│   └── progress.md              # 进度跟踪
├── src/
│   ├── system/                  # macOS 虚拟桌面模块
│   │   ├── desktop/
│   │   ├── window-manager/
│   │   ├── dock/
│   │   ├── menu-bar/
│   │   ├── finder/
│   │   └── apps/
│   ├── game/                    # Minecraft 游戏模块
│   │   ├── engine/
│   │   ├── world/
│   │   ├── player/
│   │   └── ui/
│   ├── shared/                  # 共享类型和工具
│   └── integration/             # 集成层（AppRegistry）
└── tests/
```

---

## 📋 开发规范

本项目采用 **文档优先** 原则和 **多 Agent 协同** 工作流。

所有开发 MUST 先阅读 `claude.md`（项目宪法），再阅读相关文档，最后才开始写代码。

详见 [claude.md](./claude.md)

---

## ⚖️ 版权声明

本项目所有视觉资源（图标、壁纸、Logo）均为原创设计，参考 macOS 设计语言但不复制 Apple 受版权保护的资源。

---

## 📝 License

MIT