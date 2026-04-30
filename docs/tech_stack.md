# 技术栈文档 (Tech Stack)

> **文档版本**: v1.2.0（实际版本同步）
> **最后更新**: 2026-04-30
> **维护者**: Architect Agent
> **关联文档**: claude.md#十四、backend_structure.md、frontend_guideline.md、prd.md#八

---

## 一、核心技术栈

### 1.1 总览

| 类别 | 选型 | 实际安装版本 | 理由 |
|------|------|------------|------|
| **语言** | TypeScript | ~6.0.2 | 类型安全，减少运行时错误，IDE 支持好 |
| **前端框架** | React | ^19.2.5 | 生态成熟，组件化开发，适合复杂 UI |
| **样式方案** | Tailwind CSS + CSS Modules | ^3.4.17 | Tailwind 快速布局 + CSS Modules 隔离组件样式 |
| **状态管理** | Zustand | ^5.0.0 | 轻量、简单、支持 persist middleware |
| **构建工具** | Vite | ^8.0.10 | 极速 HMR，原生 ESM，配置简单 |
| **包管理器** | pnpm | ≥ 10.x | 磁盘效率高，严格依赖管理 |
| **测试框架** | Vitest | ^3.2.1 | 与 Vite 深度集成，兼容 Jest API |
| **组件测试** | React Testing Library | ^16.3.0 | 测试用户行为而非实现细节 |
| **E2E 测试** | Playwright | （未安装，Phase 4 引入） | 跨浏览器 E2E 测试 |
| **Lint** | ESLint + Prettier | ESLint ^10.2.1 / Prettier ^3.5.3 | 代码风格统一 |
| **类型检查** | tsc --noEmit | - | TypeScript 编译器检查 |
| **辅助工具** | PostCSS + Autoprefixer | postcss ^8.5.6 / autoprefixer ^10.4.21 | CSS 处理流水线 |
| **测试环境** | jsdom | ^26.1.0 | 浏览器 DOM 模拟 |
| **类型包** | @testing-library/jest-dom | ^6.6.0 | DOM 断言扩展 |

### 1.2 版本锁定策略

```
规则 VER-1: package.json 中核心依赖 MUST 使用 ^ (caret) 锁定主版本
规则 VER-2: 开发依赖可使用 ^ 锁定
规则 VER-3: pnpm-lock.yaml MUST 提交到 git
规则 VER-4: 引入新依赖前 MUST 在 progress.md 记录原因
```

---

## 二、Minecraft 游戏集成方案

### 2.1 渲染方案选型

| 方案 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **Three.js** | 生态成熟，文档丰富，社区活跃 | 包较大，需自行优化 Voxel 渲染 | ⭐⭐⭐⭐⭐ |
| **Babylon.js** | 内置物理引擎，性能好 | 学习曲线较陡，包较大 | ⭐⭐⭐ |
| **Raw WebGL/WebGPU** | 完全控制，性能最优 | 开发成本极高 | ⭐⭐ |
| **regl** | 轻量 WebGL wrapper | 生态小，Voxel 需完全自研 | ⭐⭐ |

### 2.2 推荐方案：Three.js

> **[Assumption] 推荐使用 Three.js 作为 Minecraft 渲染引擎。**

理由：
1. 最成熟的 Web 3D 渲染库，遇到问题容易找到解决方案
2. 支持 InstancedMesh（Voxel 渲染性能优化关键）
3. 有现成的 PointerLockControls（第一人称视角）
4. 有社区 Voxel 引擎参考实现
5. 与 React 集成方案成熟（@react-three/fiber）

### 2.3 Voxel 渲染优化策略

```
策略 1: InstancedMesh
  - 相同方块类型使用 InstancedMesh 批量渲染
  - 减少 draw call 数量

策略 2: Chunk 管理
  - 世界按 16x16x16 区块划分
  - 只渲染玩家视距内的区块
  - 区块卸载时释放内存

策略 3: 面剔除 (Face Culling)
  - 被其他方块完全遮挡的面不渲染
  - 只渲染暴露在空气中的面

策略 4: 视距控制
  - 默认视距 4 个区块 (64 blocks)
  - 可由用户调整（影响性能和可见范围）

策略 5: 顶点合并 (Greedy Meshing)
  - 将相邻的同类型方块面合并为大面
  - 减少顶点数量
  - [Assumption] Phase 3 可先不实现，先用 InstancedMesh
```

### 2.4 React 集成方案

> **[Assumption] 使用 @react-three/fiber 将 Three.js 集成到 React 组件中。**

```typescript
// 概念示例
function MinecraftWindow() {
  return (
    <Canvas>
      <MinecraftScene />
      <MinecraftHUD />    {/* React overlay UI */}
    </Canvas>
  );
}
```

优势：
- Canvas 和 HUD UI 都是 React 组件
- 生命周期与 React 组件一致（自动清理）
- 与系统窗口管理无缝集成

---

## 三、样式方案详解

### 3.1 Tailwind CSS 使用规则

```
规则 TW-1: Tailwind 用于布局、间距、基础样式（快速开发）
规则 TW-2: 复杂/可复用组件样式 MUST 使用 CSS Modules（样式隔离）
规则 TW-3: macOS 系统级样式（窗口阴影、毛玻璃）MUST 使用 CSS Variables
规则 TW-4: MUST NOT 使用 Tailwind 的 @apply 创建大量自定义类（违背 Tailwind 理念）
规则 TW-5: 动画使用 Tailwind animation + 自定义 @keyframes
```

### 3.2 CSS Modules 使用场景

- 窗口组件样式
- Dock 组件样式
- 菜单栏样式
- Finder 样式
- 游戏 HUD 样式

### 3.3 全局样式

- CSS Variables 定义在 `:root`（见 frontend_guideline.md）
- 字体：-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif
- 基础 reset：使用 Tailwind 的 preflight

---

## 四、动画方案

### 4.1 系统 UI 动画

| 场景 | 方案 | 理由 |
|------|------|------|
| 窗口打开/关闭 | CSS transition/animation | 简单、GPU 加速 |
| Dock 鱼眼放大 | CSS transform + transition | 性能好 |
| Genie 最小化效果 | CSS animation + transform | 关键帧动画 |
| 菜单展开/收起 | CSS transition | 简单状态切换 |
| 启动画面进度条 | CSS animation | 纯 CSS 动画 |

### 4.2 游戏动画

| 场景 | 方案 |
|------|------|
| 玩家移动 | Three.js 内置动画循环 |
| 方块放置/破坏 | Three.js tween 或自定义动画 |
| 相机旋转 | PointerLockControls 内置 |

### 4.3 动画库（可选引入）

> 当 CSS 动画无法满足需求时，可考虑引入动画库：

| 候选 | 场景 | 引入条件 |
|------|------|---------|
| Framer Motion | 复杂列表动画、手势交互 | CSS 无法实现时 |
| GSAP | 复杂时间线动画 | Genie 效果需要精确控制时 |
| tween.js | Three.js 场景内补间动画 | 游戏内需要时 |

> MVP 阶段 MUST NOT 预先引入这些库。先用 CSS 实现，遇到瓶颈再引入。

---

## 五、代码质量工具

### 5.1 工具链

| 工具 | 用途 | 配置 |
|------|------|------|
| **ESLint** | 代码规范检查 | @typescript-eslint + eslint-plugin-react |
| **Prettier** | 代码格式化 | 统一格式规则 |
| **TypeScript** | 类型检查 | strict: true |
| **Husky** | Git hooks | pre-commit 运行 lint + type check |
| **lint-staged** | 只检查变更文件 | 提升 pre-commit 速度 |

### 5.2 ESLint 规则要点

```json
{
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
    "@typescript-eslint/no-explicit-any": "error",
    "react/jsx-no-target-blank": "error",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

---

## 六、依赖引入规则

```
规则 DEP-1: 引入新依赖前 MUST 在 progress.md 记录：
            - 依赖名和版本
            - 引入原因
            - 是否有更轻量替代方案
            - 包大小影响评估

规则 DEP-2: 引入新依赖 MUST 经 Architect Agent 确认

规则 DEP-3: 优先使用已有依赖的功能，MUST NOT 引入功能重复的依赖

规则 DEP-4: 引入的依赖 MUST 有活跃维护（最近 6 个月有更新）

规则 DEP-5: 引入的依赖 MUST 有良好的 TypeScript 类型支持

规则 DEP-6: 以下依赖明确允许引入（无需额外确认）：
            - React 生态（react, react-dom）
            - TypeScript
            - Vite
            - Tailwind CSS
            - Zustand
            - Three.js + @react-three/fiber
            - Vitest + React Testing Library
            - ESLint + Prettier

规则 DEP-7: 以下依赖明确禁止引入：
            - jQuery（与 React 冲突）
            - moment.js（用 date-fns 或 dayjs 替代）
            - lodash 全量引入（只允许 lodash.xxx 按需引入）
            - CSS-in-JS 运行时方案（styled-components, emotion）— 影响性能
```

---

## 七、暂不引入的技术

| 技术 | 原因 |
|------|------|
| Next.js / Remix | 本项目是纯客户端 SPA，不需要 SSR |
| Redux | Zustand 更轻量，足以满足需求 |
| styled-components / Emotion | CSS-in-JS 运行时有性能开销 |
| GraphQL | MVP 无后端，不需要 |
| WebAssembly | MVP 阶段 Voxel 计算量 JS 可以处理 |
| WebGPU | 浏览器支持度还不够（2026 年仍以 WebGL 为主） |
| 微前端 | 项目规模不需要 |
| RxJS | 异步复杂度不需要 |
| Electron / Tauri | MVP 阶段只做 Web App，打包为桌面 App 是后续目标 |

### 7.1 未来打包方案（MVP 后考虑）

| 方案 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **Electron** | 生态成熟，Chromium 内核一致 | 包体积大（~100MB+），内存占用高 | ⭐⭐⭐⭐ |
| **Tauri** | 轻量（~10MB），使用系统 WebView | 需处理跨平台 WebView 差异 | ⭐⭐⭐⭐⭐ |

> MVP 完成后，优先考虑 Tauri 打包为桌面应用（单窗口运行虚拟桌面）。

---

## 八、待确认技术选型

| # | 问题 | 候选方案 | 推荐 | 状态 |
|---|------|---------|------|------|
| TS-1 | 渲染引擎 | Three.js / Babylon.js / Raw WebGL | Three.js | ⏳ 待确认 |
| TS-2 | React-Three 集成 | @react-three/fiber / 直接集成 | @react-three/fiber | ⏳ 待确认 |
| TS-3 | IndexedDB 封装 | idb / Dexie.js / raw API | idb | ⏳ 待确认 |
| TS-4 | 动画库是否需要 | CSS only / Framer Motion / GSAP | CSS only（先不引入） | ⏳ 待确认 |
| TS-5 | 字体方案 | System font / SF Pro (Web) | System font（先不引入 SF Pro） | ⏳ 待确认 |
| TS-6 | 图标方案 | SVG 手绘 / Icon Library / SF Symbols | SVG 手绘（先不引入库） | ⏳ 待确认 |
| TS-7 | 路由库 | React Router / 不需要 | 不需要（SPA 单页面） | ⏳ 待确认 |

---

## 九、项目初始化命令（参考）

```bash
# 创建项目（Phase 1 时执行）
pnpm create vite macos-web --template react-ts
cd macos-web
pnpm install

# 安装核心依赖
pnpm add zustand three @react-three/fiber

# 安装开发依赖
pnpm add -D tailwindcss postcss autoprefixer
pnpm add -D @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-react-hooks
pnpm add -D prettier
pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom
pnpm add -D husky lint-staged

# 初始化 Tailwind
pnpm dlx tailwindcss init -p
```

> 以上命令仅供参考，Phase 1 实际执行时由 Architect Agent 确认后执行。

---

> **文档版本**: v1.0.0
> **最后更新**: 2026-04-29
> **下次审查**: Phase 1 开始前，由 Architect Agent 最终确认技术选型