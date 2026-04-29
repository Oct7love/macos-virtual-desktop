# 实施计划 (Implementation Plan)

> **文档版本**: v1.1.0（产品定位更新）
> **最后更新**: 2026-04-29
> **维护者**: PM Agent + Architect Agent
> **关联文档**: claude.md#四、tech_stack.md、prd.md、progress.md

---

## 一、总览

### 1.1 阶段划分

| 阶段 | 名称 | 目标 | 预估工作量 |
|------|------|------|-----------|
| **Phase 0** | 文档与项目初始化 | 文档就绪、项目骨架搭建 | 已完成（本文档即 Phase 0 产物） |
| **Phase 1** | 项目骨架与基础桌面 | Vite + React 项目启动、桌面渲染、壁纸、菜单栏 | 中等 |
| **Phase 2** | 窗口管理器 / Dock / Finder | 核心系统交互全部可用 | 较大 |
| **Phase 3** | Minecraft 游戏集成 | Voxel 游戏可运行，以应用形式集成到系统 | 大 |
| **Phase 4** | 系统 Polish / 动效 / 测试 | 视觉还原度提升、动效完善、全面测试 | 中等 |

### 1.2 依赖关系

```
Phase 0 (文档) ──已完成──→ Phase 1 (骨架)
                              │
                              ▼
                         Phase 2 (系统交互)
                              │
                              ▼
                         Phase 3 (游戏集成)
                              │
                              ▼
                         Phase 4 (Polish)
```

Phase 1 和 Phase 2 有强依赖关系。Phase 3 依赖 Phase 2 的窗口管理器。Phase 4 依赖所有前置阶段。

---

## 二、Phase 0：文档与项目初始化（当前阶段）

### 2.1 目标

- 所有核心文档已创建并就绪
- claude.md 已建立约束体系
- 文档间一致性已确认

### 2.2 交付物

| 交付物 | 状态 | 文件 |
|--------|------|------|
| 项目宪法 | ✅ | claude.md |
| 产品需求文档 | ✅ | docs/prd.md |
| 应用流程文档 | ✅ | docs/app_flow.md |
| 前端开发规范 | ✅ | docs/frontend_guideline.md |
| 后端架构文档 | ✅ | docs/backend_structure.md |
| 技术栈文档 | ✅ | docs/tech_stack.md |
| 实施计划 | ✅ | docs/implementation_plan.md |
| 进度文档 | ✅ | docs/progress.md |

### 2.3 验收标准

- [ ] 所有文档已创建
- [ ] 文档间无明显矛盾
- [ ] claude.md 约束体系已建立
- [ ] 待确认问题已记录

---

## 三、Phase 1：项目骨架与虚拟桌面基础

### 3.1 目标

搭建完整的开发环境和项目骨架，实现虚拟桌面基础渲染，包括壁纸、菜单栏、桌面图标和 Dock 基础结构。**所有资源必须原创，不得使用 Apple 受版权保护的素材。**

### 3.2 交付物

| # | 交付物 | 描述 | 对应 Agent |
|---|--------|------|-----------|
| 1 | Vite + React + TS 项目 | 项目初始化，所有工具链配置完成 | Architect |
| 2 | Tailwind CSS + ESLint + Prettier 配置 | 代码质量工具就绪 | Architect |
| 3 | Zustand store 骨架 | useDesktopStore, useWindowStore, useDockStore, useMenuBarStore | Frontend |
| 4 | 虚拟文件系统 | 内存文件系统，预设目录结构（纯模拟，不操作真实 FS） | System |
| 5 | 桌面组件 | 壁纸展示 + 桌面图标 + 右键菜单 | Frontend |
| 6 | 菜单栏组件 | 项目 Logo + App 名称 + 状态栏（模拟时间） | Frontend |
| 7 | Dock 基础结构 | 底部固定、毛玻璃背景、图标渲染 | Frontend |
| 8 | CSS Variables 定义 | 色彩体系、字体、阴影等全局变量 | Frontend |
| 9 | 原创视觉资源 | 壁纸、Logo、应用图标（全部原创） | Frontend |
| 8 | 基础单元测试 | Store 测试、文件系统测试 | QA |

### 3.3 建议 Worktree / Branch

```
feat/project-setup        → Vite 项目初始化、依赖安装、工具链配置
feat/desktop-wallpaper    → 壁纸组件
feat/desktop-icons        → 桌面图标组件
feat/menu-bar             → 菜单栏组件
feat/virtual-fs           → 虚拟文件系统
feat/zustand-stores       → Zustand store 骨架
```

### 3.4 建议 Agent 分工

| 任务 | 建议 Agent | 原因 |
|------|-----------|------|
| 项目初始化 + 工具链 | Architect Agent | 技术决策 |
| Zustand Store 设计 | Architect Agent + Frontend Agent | 架构 + 实现 |
| 虚拟文件系统 | System Agent | 系统级功能 |
| 桌面 UI 组件 | Frontend Agent | UI 开发 |
| 测试 | QA Agent | 测试保障 |

### 3.5 验收标准

- [ ] `pnpm dev` 可以启动开发服务器
- [ ] 浏览器中可以看到完整的桌面（壁纸 + 菜单栏 + 图标）
- [ ] 菜单栏显示时间和系统图标
- [ ] 桌面图标可点击（暂时只做视觉，不做功能）
- [ ] 右键菜单可弹出
- [ ] 所有 lint 和 type check 通过
- [ ] 核心 store 有单元测试

### 3.6 风险

| 风险 | 影响 | 缓解 |
|------|------|------|
| 壁纸资源获取 | 视觉效果差 | 使用开源壁纸或纯色/渐变背景先顶替 |
| 菜单栏时间格式 | 体验不真实 | 参考 macOS 真实时间格式 |

---

## 四、Phase 2：虚拟窗口管理器 / Dock / Finder

### 4.1 目标

实现虚拟桌面的核心交互：完整的窗口管理（拖拽、缩放、最小化、最大化、关闭）、**Dock 栏完整交互（MVP 核心功能：底部固定、毛玻璃、鱼眼放大、点击打开 App、运行指示器、最小化回到 Dock）**、Finder 虚拟文件浏览。

### 4.2 交付物

| # | 交付物 | 描述 | 对应 Agent |
|---|--------|------|-----------|
| 1 | Window Manager | 窗口创建/拖拽/缩放/最小化/最大化/关闭/层级管理 | System |
| 2 | 红绿黄按钮组件 | 关闭/最小化/最大化按钮，悬浮态 | Frontend |
| 3 | Dock 组件 | 应用图标、运行指示器、分隔线、回收站 | Frontend |
| 4 | Dock 鱼眼效果 | 鼠标悬浮放大动画 | Frontend |
| 5 | Dock 弹跳动画 | 应用启动弹跳 | Frontend |
| 6 | Finder 组件 | 文件浏览、侧边栏、工具栏、路径栏 | System |
| 7 | Finder 视图切换 | 图标视图 / 列表视图 | Frontend |
| 8 | 系统应用（计算器） | 基础四则运算 | Frontend |
| 9 | 系统应用（备忘录） | 简单文本编辑 | Frontend |
| 10 | 系统应用（终端） | 模拟终端界面 | Frontend |
| 11 | 集成层基础 | AppRegistry 实现 | Integration |
| 12 | 窗口管理测试 | 拖拽/缩放/层级测试 | QA |

### 4.3 建议 Worktree / Branch

```
feat/window-manager       → 窗口管理器核心
feat/window-buttons       → 红绿黄按钮组件
feat/dock                 → Dock 组件
feat/dock-effects         → Dock 鱼眼 + 弹跳动画
feat/finder               → Finder 组件
feat/finder-views         → Finder 视图切换
feat/app-calculator       → 计算器应用
feat/app-notes            → 备忘录应用
feat/app-terminal         → 终端应用
feat/app-registry         → AppRegistry 集成层
```

### 4.4 建议 Agent 分工

| 任务 | 建议 Agent |
|------|-----------|
| Window Manager 核心逻辑 | System Agent |
| Window UI 组件 | Frontend Agent |
| Dock 组件 + 效果 | Frontend Agent |
| Finder 核心逻辑 | System Agent |
| Finder UI 组件 | Frontend Agent |
| 系统应用 | Frontend Agent |
| AppRegistry 集成层 | Integration Agent |
| 测试 | QA Agent |

### 4.5 验收标准

- [ ] 可以通过 Dock 启动应用，应用在窗口中显示
- [ ] 窗口可以拖拽移动
- [ ] 窗口可以拖拽边缘缩放
- [ ] 红色按钮关闭窗口
- [ ] 黄色按钮最小化窗口（带动画）
- [ ] 绿色按钮最大化/还原窗口
- [ ] 多个窗口可以同时打开，层级正确
- [ ] Dock 鱼眼效果流畅
- [ ] Finder 可以浏览虚拟文件系统
- [ ] Finder 可以切换图标/列表视图
- [ ] 计算器可以进行基本运算
- [ ] 备忘录可以编辑文本
- [ ] 终端可以输入命令并显示输出
- [ ] 所有交互帧率 ≥ 30fps

### 4.6 风险

| 风险 | 影响 | 缓解 |
|------|------|------|
| 窗口拖拽性能 | 交互卡顿 | 使用 transform 而非 top/left |
| Genie 动画实现复杂 | 视觉效果差 | 先用简单缩放动画，Phase 4 再优化 |
| Finder 文件系统交互复杂 | 开发周期长 | 先做基础浏览，不做拖拽排序等高级功能 |

---

## 五、Phase 3：Minecraft 游戏集成

### 5.1 目标

实现一个可在虚拟桌面窗口中运行的 Minecraft 风格 Voxel 游戏。游戏以 App 形式注册到虚拟桌面的 AppRegistry 中，可通过 Dock 或 Launchpad 启动，运行在虚拟桌面的窗口内。

### 5.2 交付物

| # | 交付物 | 描述 | 对应 Agent |
|---|--------|------|-----------|
| 1 | Three.js 渲染引擎初始化 | WebGL 上下文、场景、相机、渲染器 | Game |
| 2 | Voxel 世界生成 | 程序化地形生成（草地、石头、水） | Game |
| 3 | Chunk 管理系统 | 区块加载/卸载、视距控制 | Game |
| 4 | 方块系统 | 至少 10 种方块类型，方块数据管理 | Game |
| 5 | 玩家控制器 | 第一人称视角、WASD 移动、跳跃、碰撞 | Game |
| 6 | 方块交互 | 放置/破坏方块 | Game |
| 7 | 游戏 HUD | 准星、物品栏、背包 UI | Game |
| 8 | 游戏主菜单 | 简版主菜单（单人游戏、设置） | Game |
| 9 | 暂停菜单 | ESC 暂停、继续/退出选项 | Game |
| 10 | Pointer Lock 集成 | 鼠标锁定/解锁与窗口焦点联动 | Integration |
| 11 | 窗口 resize 处理 | 窗口大小变化时 Canvas 自适应 | Integration |
| 12 | 窗口焦点联动 | 最小化暂停渲染、关闭释放资源 | Integration |
| 13 | 游戏存档 | 保存/加载世界和玩家状态 | Game |
| 14 | AppRegistry 注册 | Minecraft 注册为系统应用 | Integration |
| 15 | Launchpad 集成 | Launchpad 中显示 Minecraft 图标 | Integration |
| 16 | 性能测试 | 帧率 ≥ 30fps 验证 | QA |

### 5.3 建议 Worktree / Branch

```
feat/game-engine-init     → Three.js 渲染引擎初始化
feat/game-world-gen       → Voxel 世界生成
feat/game-chunk-system    → Chunk 管理系统
feat/game-blocks          → 方块系统
feat/game-player          → 玩家控制器
feat/game-block-interact  → 方块交互
feat/game-hud             → 游戏 HUD
feat/game-menus           → 游戏主菜单 + 暂停菜单
feat/game-integration     → Pointer Lock + 窗口联动
feat/game-save            → 游戏存档
feat/game-registry        → AppRegistry 注册
```

### 5.4 建议 Agent 分工

| 任务 | 建议 Agent |
|------|-----------|
| 渲染引擎 + 世界生成 + Chunk | Game Agent |
| 方块系统 + 玩家控制 + 交互 | Game Agent |
| 游戏 UI (HUD + Menus) | Game Agent + Frontend Agent |
| Pointer Lock + 窗口联动 | Integration Agent |
| AppRegistry + Launchpad | Integration Agent |
| 性能测试 | QA Agent |

### 5.5 验收标准

- [ ] 可以在 Dock/Launchpad 中看到 Minecraft 图标
- [ ] 点击图标打开游戏窗口，显示加载画面
- [ ] 进入游戏后可以看到 Voxel 地形
- [ ] WASD 可以移动角色
- [ ] 鼠标可以控制视角
- [ ] 左键可以破坏方块
- [ ] 右键可以放置方块
- [ ] 物品栏可以切换方块
- [ ] ESC 可以暂停并显示菜单
- [ ] 游戏帧率 ≥ 30fps（默认视距）
- [ ] 窗口最小化时游戏暂停，恢复后继续
- [ ] 窗口关闭时游戏正确清理资源
- [ ] 游戏存档可以保存和加载

### 5.6 风险

| 风险 | 影响 | 缓解 |
|------|------|------|
| Voxel 渲染性能不足 | 游戏卡顿 | InstancedMesh + Chunk 管理 + 视距控制 |
| Pointer Lock 与窗口管理冲突 | 鼠标行为异常 | 明确锁定/解锁时机，窗口失焦时自动解锁 |
| 大世界内存占用 | 浏览器崩溃 | Chunk 卸载 + 内存监控 |
| WebGL 上下文丢失 | 游戏崩溃 | 监听 webglcontextlost 事件，提供恢复方案 |

---

## 六、Phase 4：系统 Polish / 动效 / 测试

### 6.1 目标

提升视觉还原度，完善所有动效，进行全面测试，修复 Bug，优化性能。

### 6.2 交付物

| # | 交付物 | 描述 | 对应 Agent |
|---|--------|------|-----------|
| 1 | Genie 最小化动画 | 窗口最小化到 Dock 的 Genie 效果 | Frontend |
| 2 | 窗口打开/关闭动画 | 缩放 + 透明度过渡 | Frontend |
| 3 | Dock 弹跳动画优化 | 平滑的弹跳物理效果 | Frontend |
| 4 | 壁纸切换功能 | 系统偏好设置中切换壁纸 | System |
| 5 | 系统偏好设置面板 | 壁纸、外观、Dock 偏好设置 | Frontend |
| 6 | Launchpad | 全屏应用网格展示 | Frontend |
| 7a | 通知中心 | 右侧滑出面板，显示模拟通知 | Frontend |
| 7 | Safari 应用 | 内嵌 iframe 浏览器 | Frontend |
| 8 | 视觉细节优化 | 阴影、圆角、毛玻璃效果优化 | Frontend |
| 9 | E2E 测试 | 核心流程 E2E 测试 | QA |
| 10 | 性能优化 | 首屏加载优化、游戏性能优化 | All |
| 11 | Bug 修复 | 各阶段遗留 Bug | All |
| 12 | 文档更新 | 所有文档最终版 | Doc |

### 6.3 建议 Worktree / Branch

```
feat/genie-animation      → Genie 最小化动画
feat/window-animations    → 窗口打开/关闭动画优化
feat/system-preferences   → 系统偏好设置
feat/launchpad            → Launchpad
feat/app-safari           → Safari 应用
fix/visual-polish         → 视觉细节修复
fix/bugfix-xxx            → Bug 修复
test/e2e                  → E2E 测试
docs/final-update         → 文档最终更新
```

### 6.4 验收标准

- [ ] 所有动效流畅（≥ 30fps）
- [ ] macOS 视觉还原度 ≥ 80%（主观评估）
- [ ] 所有 MVP 功能可用
- [ ] E2E 测试覆盖核心流程
- [ ] 首屏加载 ≤ 3 秒
- [ ] 无阻断性 Bug
- [ ] 文档与代码一致

---

## 七、总体阻塞与风险

| 风险 | 影响阶段 | 概率 | 影响 | 缓解措施 |
|------|---------|------|------|---------|
| 技术选型确认延迟 | Phase 1 | 中 | 阻塞启动 | 尽快确认 TS-1~TS-7 |
| 壁纸/图标资源获取 | Phase 1 | 低 | 视觉效果差 | 使用开源替代 |
| 窗口管理器复杂度 | Phase 2 | 高 | 开发周期长 | 先做核心功能 |
| Voxel 渲染性能 | Phase 3 | 高 | 游戏体验差 | 严格性能测试 |
| 多 Agent 协同冲突 | 全程 | 中 | 代码冲突 | 严格 worktree 隔离 |

---

> **文档版本**: v1.0.0
> **最后更新**: 2026-04-29
> **下次审查**: Phase 1 完成后更新