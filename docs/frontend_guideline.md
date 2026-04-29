# 前端开发规范 (Frontend Guideline)

> **文档版本**: v1.1.0（产品定位更新 + 版权约束）
> **最后更新**: 2026-04-29
> **维护者**: Frontend Agent + Architect Agent
> **关联文档**: claude.md#六、tech_stack.md、prd.md#五、prd.md#八

---

## 〇、版权与原创设计约束

> **🔴 强制规则：所有视觉资源 MUST 为原创或开源授权，MUST NOT 复制 Apple 受版权保护的资源。**

```
规则 VIS-1: MUST NOT 使用 Apple 官方 SF Pro 字体文件，使用系统字体栈模拟
规则 VIS-2: MUST NOT 使用 macOS 原版壁纸，使用原创壁纸或开源壁纸
规则 VIS-3: MUST NOT 使用 Apple Logo，使用项目自定义 Logo
规则 VIS-4: 应用图标 MUST 为原创设计，风格可参考 macOS 但不得直接复制
规则 VIS-5: 系统图标 MUST 使用 SVG 手绘或开源图标库，不得使用 SF Symbols 原始文件
规则 VIS-6: 界面中可用 "模拟桌面" 替代 "macOS" 文字（视具体场景决定）
```

---

## 一、macOS 风格设计原则

> 本项目目标是**原创但高度接近 macOS 视觉风格**的设计。

### 1.1 视觉哲学

- **真实感 (Realism)**：UI 元素应有深度感（阴影、圆角、毛玻璃）
- **一致性 (Consistency)**：所有组件遵循统一的设计语言
- **轻量感 (Lightness)**：界面感觉轻盈、不沉重
- **细节 (Detail)**：注意小细节（按钮悬浮态、过渡动画、像素对齐）
- **原创性 (Originality)**：所有资源必须原创，参考 macOS 设计语言但不得直接复制

### 1.2 色彩体系

```css
:root {
  /* macOS 系统色 */
  --accent-color: #007AFF;        /* 系统强调色（蓝色） */
  --background-primary: #F5F5F7;  /* 主背景 */
  --background-window: #FFFFFF;   /* 窗口背景 */
  --background-sidebar: #F5F5F7;  /* 侧边栏背景 */
  --text-primary: #1D1D1F;        /* 主文本 */
  --text-secondary: #86868B;      /* 次要文本 */
  --border-color: #D2D2D7;        /* 边框色 */
  --shadow-window: rgba(0, 0, 0, 0.15);  /* 窗口阴影 */

  /* 窗口按钮色 */
  --btn-close: #FF5F57;           /* 红色关闭 */
  --btn-minimize: #FEBC2E;        /* 黄色最小化 */
  --btn-maximize: #28C840;        /* 绿色最大化 */

  /* 毛玻璃 */
  --backdrop-blur: blur(20px);
  --backdrop-bg: rgba(255, 255, 255, 0.72);
}
```

---

## 二、桌面 UI 规范

### 2.1 壁纸层

- 壁纸 MUST 覆盖整个视口 (100vw × 100vh)
- 壁纸 MUST 使用 `object-fit: cover` 保证填充
- 壁纸切换 MUST 有淡入淡出过渡动画（300ms）

### 2.2 桌面图标

- 图标大小：72px × 72px（含图标 + 2px padding）
- 图标下方文字：12px，白色，带文字阴影（保证在深色壁纸上可读）
- 图标网格间距：水平 90px，垂直 100px
- 选中态：图标下方显示蓝色高亮背景 + 白色文字（无阴影）
- 图标排列：从左到右，从上到下

### 2.3 右键菜单

- 背景：毛玻璃效果 (backdrop-filter: blur)
- 圆角：6px
- 菜单项高度：28px
- 菜单项 hover 态：蓝色高亮
- 分隔线：1px solid rgba(0,0,0,0.1)
- 动画：淡入 150ms

---

## 三、Dock 规范

### 3.1 尺寸与位置

- Dock 高度：68px（含图标区域 + 边距）
- 图标默认大小：48px × 48px
- 图标最大放大：72px × 72px（悬浮时）
- Dock 底部距屏幕底部：4px
- 图标间距：8px
- Dock 水平居中

### 3.2 Dock 背景

- 背景：毛玻璃效果
- 背景色：rgba(255, 255, 255, 0.2)
- backdrop-filter: blur(20px) saturate(180%)
- 圆角：16px（顶部也有圆角）
- 边框：0.5px solid rgba(255, 255, 255, 0.3)

### 3.3 鱼眼效果

- 当前图标：scale(1.5)
- 左右 1 个图标：scale(1.25)
- 左右 2 个图标：scale(1.1)
- 其余图标：scale(1.0)
- 动画：transition 150ms ease-out

### 3.4 运行指示器

- 位置：图标正下方
- 大小：4px × 4px 圆形
- 颜色：白色（深色 Dock）或深灰色（浅色背景）
- 无动画，静止显示

### 3.5 弹跳动画

- 应用启动时弹跳 3 次
- 弹跳高度：20px
- 每次弹跳持续：300ms
- 使用 CSS animation + transform: translateY

---

## 四、Window 规范

### 4.1 标题栏

- 高度：38px（含红绿黄按钮区域）
- 背景色：非激活时 #E8E8E8，激活时渐变 #E8E8E8 → #D6D6D6
- 标题文字：13px，居中，#333333
- 圆角：窗口整体 10px（仅顶部）

### 4.2 红绿黄按钮

- 大小：12px × 12px 圆形
- 水平间距：8px
- 距左侧：12px
- 距顶部：13px（垂直居中于标题栏）
- 默认颜色：#FF5F57 / #FEBC2E / #28C840
- 非激活时：三个按钮统一灰色 #D5D5D5
- 悬浮时：显示对应图标（× − ↗），字体 8px，颜色 rgba(0,0,0,0.5)

### 4.3 窗口阴影

```css
.window {
  box-shadow:
    0 22px 70px 4px rgba(0, 0, 0, 0.2),   /* 主阴影 */
    0 0 0 0.5px rgba(0, 0, 0, 0.1);         /* 边框描边 */
}
```

### 4.4 窗口动画

- 打开：scale(0.95) → scale(1)，opacity 0 → 1，200ms ease-out
- 关闭：scale(1) → scale(0.95)，opacity 1 → 0，150ms ease-in
- 最小化 (Genie)：缩小并移向 Dock 位置，300ms cubic-bezier
- 最大化：平滑扩展到全屏，300ms ease-in-out

### 4.5 窗口约束

- 最小尺寸：400px × 300px（默认，可按应用自定义）
- 最大尺寸：视口宽度 × (视口高度 - 菜单栏高度)
- 窗口 MUST NOT 拖出屏幕顶部（标题栏始终可见至少 20px）
- 窗口可以部分超出屏幕左右和底部

---

## 五、菜单栏规范

### 5.1 尺寸

- 高度：25px（固定）
- 位置：屏幕最顶部，全宽
- 背景：毛玻璃，rgba(255, 255, 255, 0.8) + backdrop-filter: blur(20px)

### 5.2 左侧内容

- Apple Logo：16px × 16px，距左 10px
- 应用名：13px，bold，Apple Logo 右侧 16px
- 菜单项：13px，水平排列，间距由内容决定

### 5.3 右侧状态栏

- 时间：13px，格式 "周三 4月29日 下午3:30" 或 "Wed Apr 29 3:30 PM"
- 图标：Wi-Fi、电池、音量，16px，间距 6px
- 从右向左排列

### 5.4 下拉菜单

- 宽度：根据内容自适应（min 200px）
- 背景：毛玻璃效果
- 圆角：6px
- 阴影：0 4px 12px rgba(0,0,0,0.15)
- 项高：28px
- 分隔线：1px
- 快捷键文字：右对齐，灰色

---

## 六、Finder 视觉规范

### 6.1 窗口布局

```
┌─────────────────────────────────────────────┐
│ ← →  ▸  [搜索]                  ◻ ◻ ◻      │ ← 工具栏 38px
├──────────┬──────────────────────────────────┤
│ 收藏     │                                  │
│  ├ 桌面  │     内容区 (Content Area)         │ ← 侧边栏 180px
│  ├ 文档  │     图标视图 或 列表视图           │
│  ├ 下载  │                                  │
│ 最近     │                                  │
│ 应用     │                                  │
├──────────┴──────────────────────────────────┤
│ /Users/username/Desktop                      │ ← 路径栏 24px
└─────────────────────────────────────────────┘
```

### 6.2 侧边栏

- 宽度：180px（可拖拽调整，min 150px，max 300px）
- 背景：#F5F5F7
- 项目高度：30px
- 图标：16px × 16px，距左 12px
- 文字：13px，距图标 8px
- hover 态：背景 rgba(0,0,0,0.05)
- 选中态：背景 #007AFF，文字白色

### 6.3 图标视图

- 图标大小：64px × 64px
- 文字：12px，图标下方 4px
- 网格间距：水平 100px，垂直 100px
- 选中态：蓝色高亮背景

### 6.4 列表视图

- 行高：26px
- 表头：背景 #F5F5F7，文字 12px bold
- 列：名称 | 大小 | 修改日期 | 类型
- 交替行背景：#FFFFFF / #F9F9F9
- 选中态：蓝色高亮

---

## 七、图标规范

### 7.1 应用图标

- Dock 图标：48px × 48px（源文件 ≥ 128px × 128px，支持 retina）
- Launchpad 图标：80px × 80px
- 格式：PNG（透明背景）或 SVG
- 圆角：macOS 标准圆角矩形（约 22% 圆角半径）
- 阴影：轻微阴影，模拟 macOS 图标风格

### 7.2 系统图标

- 菜单栏图标：16px × 16px
- Finder 侧边栏图标：16px × 16px
- 工具栏图标：20px × 20px
- 格式优先使用 SVG（支持颜色继承）

### 7.3 图标来源策略

- MUST NOT 使用 Apple SF Symbols 原始文件
- 所有图标 MUST 为 SVG 手绘或来自开源图标库（如 Feather Icons、Lucide 等）
- 优先使用 SVG，便于颜色和大小调整
- 避免使用位图图标，除非是应用图标
- 应用图标 MUST 为原创设计，风格参考 macOS 但不得直接复制

---

## 八、动效规范

### 8.1 通用动效参数

| 类型 | 持续时间 | 缓动函数 | 用途 |
|------|---------|---------|------|
| 微交互 | 150ms | ease-out | hover、focus、状态切换 |
| 标准动画 | 200ms | ease-out | 打开/关闭组件 |
| 复杂动画 | 300ms | cubic-bezier | 窗口最小化、最大化 |
| 长动画 | 500ms | ease-in-out | 启动画面、全屏切换 |

### 8.2 必须有动效的场景

- [ ] 窗口打开/关闭
- [ ] 窗口最小化 (Genie effect)
- [ ] Dock 图标悬浮放大
- [ ] Dock 图标弹跳
- [ ] 菜单展开/收起
- [ ] 模态对话框出现/消失
- [ ] 壁纸切换

### 8.3 动效性能要求

- 所有动画 MUST 使用 `transform` 和 `opacity`（GPU 加速）
- MUST NOT 在动画中使用 `top/left/width/height`
- 动画过程中 MUST NOT 触发 layout reflow

---

## 九、响应式规则

### 9.1 视口断点

本项目**优先桌面端**，暂不支持移动端。

| 断点 | 宽度 | 行为 |
|------|------|------|
| 小桌面 | 1280px - 1440px | Dock 图标缩小，窗口默认尺寸缩小 |
| 标准桌面 | 1440px - 1920px | 默认尺寸 |
| 大桌面 | ≥ 1920px | 窗口默认尺寸增大 |

### 9.2 响应式约束

- 菜单栏高度：固定 25px，不随视口变化
- Dock：水平居中，不随视口宽度缩放
- 窗口：使用 px 单位，不使用 vw/vh（除了全屏模式）
- 壁纸：100vw × 100vh
- 最低支持宽度：1280px

---

## 十、状态管理建议

### 10.1 推荐方案：Zustand

```typescript
// 每个状态域一个 store
interface WindowStore {
  windows: WindowState[];
  activeWindowId: string | null;
  addWindow: (window: WindowState) => void;
  removeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, pos: Position) => void;
  updateWindowSize: (id: string, size: Size) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
}
```

### 10.2 Store 拆分原则

| Store | 职责 |
|-------|------|
| `useDesktopStore` | 壁纸、桌面图标 |
| `useWindowStore` | 窗口管理器状态 |
| `useDockStore` | Dock 应用列表、运行状态 |
| `useMenuBarStore` | 菜单栏状态、当前应用 |
| `useFinderStore` | Finder 路径、视图模式 |
| `useFileSystemStore` | 虚拟文件系统 |
| `useAppStore` | 已注册应用配置 |

### 10.3 状态规则

- 每个 store MUST 独立，MUST NOT 跨 store 直接引用
- store 之间的联动 MUST 通过组件层或中间件协调
- 持久化状态（壁纸、Dock 配置）MUST 使用 Zustand persist middleware
- 游戏状态 MUST NOT 放在系统 store 中（游戏内部自行管理）

---

## 十一、组件命名规范

### 11.1 文件命名

- 组件文件：`PascalCase.tsx`（如 `Window.tsx`、`DockItem.tsx`）
- 样式文件：`PascalCase.module.css` 或写在组件文件中（CSS-in-JS）
- 工具函数：`camelCase.ts`（如 `windowUtils.ts`）
- 类型定义：`PascalCase.types.ts`（如 `Window.types.ts`）
- 测试文件：`PascalCase.test.tsx`

### 11.2 组件结构

```
src/system/window-manager/
├── WindowManager.tsx           # 窗口管理器主组件
├── Window.tsx                  # 单个窗口组件
├── WindowTitleBar.tsx          # 标题栏
├── WindowButtons.tsx           # 红绿黄按钮
├── Window.types.ts             # 类型定义
├── Window.module.css           # 样式
├── WindowManager.test.tsx      # 测试
└── index.ts                    # 导出
```

### 11.3 命名规则

- 组件名 MUST 使用 PascalCase
- 自定义 Hook 名 MUST 以 `use` 开头：`useWindowDrag`
- Store 名 MUST 以 `use` 开头 + `Store` 结尾：`useWindowStore`
- CSS 类名 MUST 使用 camelCase（CSS Modules 自动处理）
- 常量 MUST 使用 UPPER_SNAKE_CASE

---

## 十二、可访问性要求

### 12.1 基础可访问性

- 所有交互元素 MUST 支持键盘导航（Tab/Enter/Escape）
- 窗口 MUST 支持 Escape 关闭
- 菜单 MUST 支持方向键导航
- 颜色对比度 MUST 满足 WCAG AA 标准（文本 ≥ 4.5:1）

### 12.2 ARIA 规则

- 窗口：`role="dialog"`，`aria-label`
- Dock：`role="toolbar"`，`aria-label="Dock"`
- 菜单：`role="menubar"` / `role="menu"` / `role="menuitem"`
- Finder 侧边栏：`role="navigation"`
- 桌面：`role="application"`（⚠️ 特殊角色，需谨慎使用）

### 12.3 暂不要求

- 屏幕阅读器对 Minecraft 游戏的完整支持（MVP 阶段不要求）
- 高对比度模式

---

## 十三、Minecraft 模块嵌入时的 UI 边界

### 13.1 边界规则

```
┌─────────────────────────────────────────┐
│  macOS System (z-index: 1000+)          │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Window (z-index: dynamic)      │   │
│  │  ┌─────────────────────────┐   │   │
│  │  │  Title Bar              │   │   │
│  │  ├─────────────────────────┤   │   │
│  │  │                         │   │   │
│  │  │  Canvas (Minecraft)     │   │   │
│  │  │  z-index: 0             │   │   │
│  │  │  position: absolute     │   │   │
│  │  │  填充窗口内容区           │   │   │
│  │  │                         │   │   │
│  │  └─────────────────────────┘   │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

### 13.2 关键约束

- 游戏 Canvas MUST 限制在窗口内容区内，MUST NOT 溢出到系统 UI
- 游戏的 Pointer Lock MUST 只在游戏窗口获得焦点时生效
- 游戏 MUST NOT 拦截系统级键盘事件（如 Cmd+Q，MVP 暂不做）
- 窗口移动/缩放时 MUST 暂停游戏渲染（或触发 resize 事件）
- 游戏 MUST 监听窗口 resize 事件，重新调整 Canvas 大小
- 游戏 MUST 在窗口最小化时暂停渲染循环（节省资源）
- 游戏 MUST 在窗口关闭时释放 WebGL 上下文

### 13.3 通信接口

游戏通过以下接口与系统通信（详见 integration 层）：

```typescript
// 系统 → 游戏
interface GameWindowEvents {
  onResize: (size: { width: number; height: number }) => void;
  onFocus: () => void;
  onBlur: () => void;
  onMinimize: () => void;
  onRestore: () => void;
  onClose: () => void;
}

// 游戏 → 系统
interface GameSystemEvents {
  requestFullscreen: () => void;
  reportPerformance: (fps: number) => void;
  reportError: (error: GameError) => void;
}
```

---

> **文档版本**: v1.1.0（产品定位更新 + 版权约束）
> **最后更新**: 2026-04-29
> **下次审查**: Phase 1 开始前，由 Architect Agent 确认技术可行性