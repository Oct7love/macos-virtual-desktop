# 🏗️ macOS Web Replica + Minecraft — 项目宪法 (Project Constitution)

> **本文档是本项目最高优先级的协作约束文件。**
> 所有 Claude Code 会话、Agent、子任务在执行任何操作前，**必须首先完整阅读本文档**，然后阅读相关项目文档，最后才能开始执行具体任务。
> **claude.md 的优先级高于任何普通实现建议。违反本文件约束的行为视为无效操作，必须回滚。**

---

## 一、项目目标 (Project Goal)

### 1.1 核心目标

构建一个**运行在单一 Web 页面中的 macOS 风格虚拟桌面模拟器**，包含：

> **⚠️ 产品定位澄清**
>
> 本项目**不是**开发真实操作系统，**不是**替代 macOS。
> 本项目是一个运行在浏览器页面（或未来打包为单一桌面 App 窗口）中的 **macOS 风格虚拟桌面 / 模拟系统**。
>
> - **不涉及**真实 OS 内核、系统驱动、系统权限、真实文件系统替换
> - **不涉及**任何与宿主操作系统的底层交互
> - **所有系统能力均为模拟层**：虚拟文件系统、虚拟进程管理、虚拟窗口管理器
> - 用户打开一个网页 URL 或 App 后，在**该窗口内**看到一个完整的仿 macOS 桌面环境

1. **macOS 虚拟桌面模块**：在单一页面/窗口内模拟 macOS 风格的桌面环境、窗口管理、Dock 栏、菜单栏、Finder、系统应用等核心体验
2. **Minecraft 游戏模块**：在该虚拟桌面中，Minecraft 作为内置 App 运行在模拟窗口内

### 1.2 模块边界

| 模块 | 范围 | 核心交付物 | 独立性要求 |
|------|------|-----------|-----------|
| **macOS 虚拟桌面模块** | 桌面环境、窗口管理、Dock、菜单栏、Finder、系统应用（终端、备忘录、Safari 等） | 运行在单一页面内的完整 macOS 风格虚拟桌面 | MUST 能独立运行，不依赖游戏模块 |
| **Minecraft 游戏模块** | Voxel 世界生成、玩家控制、方块交互、简单物理 | 可在虚拟桌面窗口中运行的 Web 游戏 | MUST 能作为独立 App 被集成，不依赖虚拟桌面模块的内部实现 |
| **集成层** | 游戏作为"App"被虚拟桌面启动、管理、展示 | 游戏以窗口形式运行在虚拟桌面中 | 集成层定义清晰接口，两个模块通过接口通信 |

### 1.3 技术定位

- **前端为主**：主要是一个前端项目，使用 Web 技术栈
- **MVP 部署方式**：Web App，浏览器直接访问 URL
- **未来打包方式**：可通过 Electron / Tauri 打包为独立桌面应用（单窗口运行）
- **可选后端**：多人游戏、云存档等场景可能需要后端支持（MVP 阶段不要求）
- **所有系统能力均为模拟**：文件系统、进程管理、窗口管理全部在内存中模拟，MUST NOT 直接操作宿主操作系统

---

## 二、文档优先原则 (Documentation-First Principle)

> **这是本项目的第一原则，任何情况下不可违反。**

### 2.1 核心规则

```
📋 规则 D-1: 任何代码实现前，必须先阅读相关文档，确认需求、设计和技术方案
📋 规则 D-2: 任何需求变更前，必须先更新或确认相关文档
📋 规则 D-3: 任何实现完成后，必须同步更新 progress.md
📋 规则 D-4: 如果发现代码和文档不一致，必须优先指出冲突，不允许直接盲改
📋 规则 D-5: 如果需求不清楚，必须先在文档中记录假设，再继续实现
📋 规则 D-6: 文档和代码冲突时，以文档为准，除非经过明确的需求变更流程
```

### 2.2 核心文档体系

| 文档 | 位置 | 职责 | 优先级 |
|------|------|------|--------|
| **claude.md** | `/claude.md` | 项目宪法、约束规则、工作流定义 | 🔴 最高 |
| **prd.md** | `/docs/prd.md` | 产品需求文档，定义功能范围和验收标准 | 🟠 高 |
| **implementation_plan.md** | `/docs/implementation_plan.md` | 实施计划，分阶段交付策略 | 🟠 高 |
| **tech_stack.md** | `/docs/tech_stack.md` | 技术栈选型和约束 | 🟠 高 |
| **frontend_guideline.md** | `/docs/frontend_guideline.md` | 前端开发规范、UI/UX 标准 | 🟡 中 |
| **backend_structure.md** | `/docs/backend_structure.md` | 后端架构设计（如需要） | 🟡 中 |
| **app_flow.md** | `/docs/app_flow.md` | 应用流程和用户交互路径 | 🟡 中 |
| **progress.md** | `/docs/progress.md` | 项目进度跟踪、完成状态 | 🟠 高 |
| **README.md** | `/README.md` | 项目说明、快速开始 | 🟡 中 |

### 2.3 文档依赖关系

```
claude.md (宪法，约束所有行为)
    │
    ├── prd.md (定义做什么)
    │       │
    │       ├── app_flow.md (用户如何使用)
    │       │
    │       └── frontend_guideline.md (UI 怎么做)
    │
    ├── tech_stack.md (用什么技术做)
    │       │
    │       └── backend_structure.md (后端架构)
    │
    ├── implementation_plan.md (分几步做)
    │       │
    │       └── progress.md (做到哪了)
    │
    └── README.md (对外说明)
```

**读取顺序**：claude.md → prd.md → tech_stack.md → implementation_plan.md → 当前任务相关文档 → progress.md（确认当前状态）

### 2.4 文档阅读强制声明

> **🔴 强制规则：以下检查清单中任何一项未完成，该 Agent / 会话的后续所有代码操作视为无效，MUST 回滚。**
>
> 不存在"跳过检查直接写代码"的例外。无论任务大小、紧急程度，检查清单不可省略。

---

## 三、Agent 通用行为规范 (Agent Behavior Standards)

### 3.1 任务开始前强制检查清单

任何 Agent / Claude Code 会话在开始执行任务前，**必须依次完成以下检查**：

```markdown
## 任务开始前检查清单 (Pre-Task Checklist)

🔴 以下所有项 MUST 完成，缺一不可。未完成则后续操作无效。

### 阶段一：必读文档（全部任务必须阅读）

- [ ] 1. 阅读 claude.md 全文
- [ ] 2. 阅读 prd.md — 理解项目需求和当前阶段目标
- [ ] 3. 阅读 tech_stack.md — 确认技术栈约束，不得引入未确认的技术/依赖
- [ ] 4. 阅读 implementation_plan.md — 确认当前处于哪个阶段、当前任务在计划中的位置
- [ ] 5. 阅读 progress.md — 确认哪些已完成、哪些进行中、哪些阻塞、哪些未开始

### 阶段二：任务相关文档（根据任务类型 MUST 阅读对应文档）

- [ ] 6. 如任务涉及 UI/样式/交互 → 阅读 frontend_guideline.md
- [ ] 7. 如任务涉及后端/数据/存储 → 阅读 backend_structure.md
- [ ] 8. 如任务涉及用户流程/导航/状态管理 → 阅读 app_flow.md
- [ ] 9. 如任务涉及特定模块（system/game）→ 阅读第十二章模块边界定义

### 阶段三：环境与状态确认

- [ ] 10. 确认当前 git worktree / 分支状态（git worktree list && git branch --show-current）
- [ ] 11. 确认当前 worktree 是否被其他 Agent 锁定（参见 3.4 排他性规则）
- [ ] 12. 确认当前任务的输入、输出、边界和验收标准（从 progress.md 任务条目中获取）

### 阶段四：任务启动记录

- [ ] 13. 在 progress.md 中标记任务状态为 🟡 进行中，记录开始时间、worktree/分支信息
- [ ] 14. 如有不确定之处，先在 progress.md 中记录假设和待确认问题（参见第十章）
```

### 3.2 任务进行中规则

```
规则 T-1: 每完成一个子任务/功能点，立即在 progress.md 中更新状态
规则 T-2: 实现过程中发现文档过时或错误，在 progress.md 中标记并创建 TODO
规则 T-3: 不得修改不属于自己职责范围的文件（参见 worktree 规则）
规则 T-4: 代码提交前必须通过 lint、type check 和已有测试
规则 T-5: 每次 commit message 必须清晰描述变更内容和关联任务
规则 T-6: 如遇到技术阻塞，先在 progress.md 记录阻塞原因，再尝试替代方案
规则 T-7: 不得引入未经 tech_stack.md 确认的技术/依赖
```

### 3.3 任务完成后交付规则

```
规则 DL-1: 代码已提交到正确的分支
规则 DL-2: 所有新增/修改的文件已通过 lint 和 type check
规则 DL-3: 相关测试已编写并通过（如适用）
规则 DL-4: progress.md 已更新，标记任务完成状态
         ⚠️ 强制声明：progress.md 未更新 = 任务未完成，不允许标记为已完成
规则 DL-5: 如有文档变更需求，已在对应文档中更新或创建 TODO
规则 DL-6: 交付物描述清晰，包含：修改了什么、为什么修改、如何验证
规则 DL-7: 如有 breaking changes，已在 progress.md 中明确标注影响范围
```

---

## 四、多 Agent 协同工作流 (Multi-Agent Collaboration Workflow)

### 4.1 Agent 角色定义

| Agent 角色 | 职责 | 输入 | 输出 / 具体交付物 | 边界 |
|-----------|------|------|------------------|------|
| **Architect Agent** | 架构设计、技术选型、接口定义 | PRD、技术约束 | `src/shared/interfaces/` 下的接口定义文件；`docs/backend_structure.md` 更新；技术方案 ADR 文档 | MUST NOT 写业务实现代码 |
| **Frontend Agent** | macOS UI 组件开发、样式实现 | frontend_guideline.md、组件接口 | `src/system/` 下的可复用 UI 组件（含 Storybook stories 或 Demo）；每个组件有对应的 `.test.tsx` 文件 | MUST NOT 修改 `src/game/`、`src/integration/` |
| **System Agent** | macOS 系统功能开发（窗口管理、Dock、Finder 等） | prd.md 系统功能需求、UI 组件 | `src/system/` 下的功能模块实现（含单元测试）；`app_flow.md` 中系统流程部分的更新 | MUST NOT 修改 `src/game/`、`src/shared/` 的接口定义 |
| **Game Agent** | Minecraft 游戏模块开发 | prd.md 游戏需求、集成接口 | `src/game/` 下的游戏模块实现（含性能测试 ≥30fps）；可在浏览器中独立运行的游戏 demo | MUST NOT 修改 `src/system/`、`src/integration/` |
| **Integration Agent** | 模块间集成、接口对接 | 各模块接口定义（来自 Architect） | `src/integration/` 下的集成代码；集成测试文件；模块间通信文档更新 | MUST NOT 修改任何模块的内部实现 |
| **QA Agent** | 测试、质量保障 | 所有模块代码 | `tests/` 下的测试文件；测试覆盖率报告；Bug 列表（记录在 progress.md） | MUST NOT 修改业务代码 |
| **Doc Agent** | 文档维护、更新 | 代码变更记录、progress.md | `docs/` 下所有文档的更新；README.md 更新；CHANGELOG 更新 | MUST NOT 修改 `src/` 下任何代码 |
| **PM Agent** | 进度管理、任务协调 | progress.md、各方报告 | progress.md 更新；任务分配记录；worktree 锁定管理 | MUST NOT 直接写代码或修改文档内容（只更新 progress.md 状态） |

### 4.2 Agent 协同流程

```
1. PM Agent 拆分任务，写入 progress.md
2. Architect Agent 确认技术方案，输出接口规范
3. 各功能 Agent 并行开发（各自 worktree/分支）：
   ├── Frontend Agent: UI 组件
   ├── System Agent: macOS 系统功能
   └── Game Agent: 游戏模块
4. Integration Agent 负责模块集成
5. QA Agent 执行测试验证
6. Doc Agent 更新文档
7. PM Agent 确认交付，更新 progress.md
```

### 4.3 Agent 间通信规范

- **接口定义**：所有模块间通信必须通过明确定义的接口（Architect Agent 输出）
- **状态可见**：每个 Agent 的工作状态必须在 progress.md 中可见
- **阻塞上报**：遇到阻塞必须在 progress.md 中标记，相关 Agent 负责响应
- **变更通知**：接口变更必须通知所有相关 Agent

### 4.4 Worktree 排他性规则（并发锁）

> **🔴 强制规则：这是多 Agent 协同的核心约束，违反此规则会导致代码冲突和数据丢失。**

```
规则 LOCK-1: 一个 worktree 同一时间只能由一个 Agent 操作，MUST NOT 多 Agent 并行修改同一 worktree
规则 LOCK-2: Agent 开始操作 worktree 前，MUST 在 progress.md 中登记：
             - Agent 名称
             - worktree / 分支名
             - 锁定开始时间
             - 预计释放时间
规则 LOCK-3: Agent 完成操作或暂停时，MUST 在 progress.md 中释放登记
规则 LOCK-4: 如发现 worktree 已被其他 Agent 锁定，MUST NOT 强制操作，应联系 PM Agent 协调
规则 LOCK-5: 两个 Agent 需要修改同一文件时，MUST 通过 PM Agent 协调先后顺序，不得自行并行修改
规则 LOCK-6: worktree 锁定超过 24 小时未释放，视为异常，PM Agent 有权强制释放
```

---

## 五、Git Worktree 使用规则 (Git Worktree Rules)

### 5.1 Worktree 策略

```
主仓库: /Users/mac/Desktop/Code/Claude code vibe coding/macos/
│
├── main (主分支，只接受合并，禁止直接开发)
│
├── worktree: feat/macos-desktop → 桌面环境开发
├── worktree: feat/window-manager → 窗口管理器开发
├── worktree: feat/dock → Dock 栏开发
├── worktree: feat/finder → Finder 文件管理器开发
├── worktree: feat/system-apps → 系统应用开发
├── worktree: feat/minecraft-game → Minecraft 游戏开发
├── worktree: feat/integration → 模块集成
├── worktree: fix/bugfix-xxx → Bug 修复
└── worktree: docs/xxx → 文档更新
```

### 5.2 Worktree 操作规则

```
规则 W-1: main 分支禁止直接 commit，所有开发在 worktree 分支进行
规则 W-2: 每个功能/Agent/任务在独立 worktree 或独立分支中进行
规则 W-3: 创建 worktree 前必须确认不存在命名冲突
规则 W-4: worktree 命名规范：feat/<功能名>、fix/<bug描述>、docs/<文档名>
规则 W-5: worktree 完成后必须通过 PR 流程合并回 main
规则 W-6: 合并前必须通过 CI 检查（lint、type check、test）
规则 W-7: 禁止在 worktree 中修改不属于该任务的文件
规则 W-8: 每次开始 worktree 工作前，必须 git pull 最新的 main
```

### 5.3 Worktree 创建示例

```bash
# 创建新的 worktree
git worktree add ../macos-feat-dock -b feat/dock

# 查看所有 worktree
git worktree list

# 完成后合并
git checkout main
git merge feat/dock --no-ff -m "feat: implement Dock component"
git worktree remove ../macos-feat-dock
```

### 5.4 Worktree 清理规则

```
规则 WC-1: 分支合并到 main 后，MUST 在 24 小时内删除对应 worktree 目录
规则 WC-2: 删除 worktree 前 MUST 确认：该分支已合并、无未提交更改、无其他 Agent 正在使用
规则 WC-3: 已删除的 worktree 分支 MUST NOT 留在本地（已合并的分支执行 git branch -d 删除）
规则 WC-4: PM Agent 每周 MUST 检查一次 worktree 列表，清理过期/废弃的 worktree
规则 WC-5: 清理命令模板：
           git worktree remove <path>    # 删除 worktree 目录
           git branch -d <branch>        # 删除已合并的本地分支
           git worktree prune            # 清理失效的 worktree 引用
```

### 5.5 合并规则（Merge Rules）

> **🔴 强制规则：Agent MUST NOT 自行将 feature 分支合并回 main。合并操作必须等待用户明确确认。**

```
规则 MERGE-1: feature 分支合并回 main 前，MUST 等待用户明确确认（用户明确说"可以合并"或"合并回 main"）
规则 MERGE-2: Agent 完成开发后，只负责提交并推送 feature 分支，然后等待用户指示
规则 MERGE-3: Agent 在等待期间 MUST NOT 执行 git merge、git rebase 或任何将 feature 分支内容写入 main 的操作
规则 MERGE-4: 如用户要求合并，Agent 执行合并前 MUST 先确认：分支已推送、测试通过、progress.md 已更新
规则 MERGE-5: 合并完成后 MUST 立即推送 main 并清理 worktree（参见 WC-1~WC-5）
规则 MERGE-6: 禁止使用 git push origin main 直接在 main 上提交代码（main 只接受 merge）
```

---

## 六、代码修改规则 (Code Modification Rules)

### 6.1 通用规则

```
规则 C-1: 修改代码前必须先阅读相关文档和现有代码
规则 C-2: 不得引入未经 tech_stack.md 确认的第三方依赖
规则 C-3: 代码风格必须遵循 frontend_guideline.md 的规定
规则 C-4: 所有公共 API 必须有 TypeScript 类型定义
规则 C-5: 组件必须有 Props 接口定义
规则 C-6: 命名规范遵循项目统一标准（参见 frontend_guideline.md）
规则 C-7: 不得硬编码配置值，必须使用配置文件或环境变量
规则 C-8: 每个文件不超过 300 行（含），超过必须拆分
规则 C-9: 任何 refactor 类型变更 MUST 在 commit message 和 progress.md 中说明：
         - 影响了哪些文件/模块
         - 是否影响已有测试
         - 是否需要同步更新文档
         - 是否有 breaking changes
规则 C-10: 引入新依赖时 MUST 在 progress.md 中记录：依赖名、版本、引入原因、是否有更轻量替代方案
```

### 6.2 模块间代码隔离

```
规则 ISO-1: macOS 系统模块不得直接 import 游戏模块的内部代码
规则 ISO-2: 游戏模块不得直接 import macOS 系统模块的内部代码
规则 ISO-3: 模块间通信只能通过集成层定义的接口进行
规则 ISO-4: 共享类型/接口定义必须放在 shared/ 或 types/ 目录
规则 ISO-5: 每个模块必须有自己的入口文件和导出定义
```

---

## 七、测试与验证规则 (Testing & Verification Rules)

```
规则 Q-1: 新增组件必须有对应的单元测试
规则 Q-2: 新增功能必须有对应的集成测试
规则 Q-3: Bug 修复必须先编写复现测试，再修复
规则 Q-4: 所有测试必须能在 CI 中运行
规则 Q-5: 测试覆盖率不低于 70%（核心模块不低于 85%）
规则 Q-6: UI 组件必须在主流浏览器中验证（Chrome、Safari、Firefox）
规则 Q-7: 游戏模块必须在目标帧率下验证性能（≥30fps）
规则 Q-8: 每次合并 main 前必须通过全部测试
```

---

## 八、Progress.md 更新规范 (Progress Tracking Rules)

### 8.1 必须更新 progress.md 的时机

- ✅ 开始新任务时
- ✅ 完成子任务时
- ✅ 发现阻塞/问题时
- ✅ 需求变更时
- ✅ 技术方案调整时
- ✅ 每日工作结束时（如适用）

### 8.2 Progress.md 格式要求

```markdown
## [任务ID] 任务名称

- **状态**: 🟡 进行中 / 🟢 已完成 / 🔴 阻塞 / ⚪ 未开始
- **负责 Agent**: xxx
- **Worktree / 分支**: feat/xxx
- **开始时间**: YYYY-MM-DD HH:mm
- **预计完成**: YYYY-MM-DD
- **实际完成**: YYYY-MM-DD（完成后填写）
- **关联文档**: prd.md#x.x, implementation_plan.md#x.x
- **完成内容**: （完成后填写具体交付物）
- **遗留问题**: （如有）
- **阻塞原因**: （如适用）
```

---

## 九、禁止事项 (Prohibited Actions)

以下行为在本项目中**严格禁止**：

| 编号 | 禁止行为 | 说明 |
|------|---------|------|
| 🚫-1 | 不读文档直接写代码 | 无论任务大小，必须先阅读相关文档 |
| 🚫-2 | 跳过 progress.md 更新 | 任何状态变化必须记录 |
| 🚫-3 | 在 main 分支直接开发 | 所有开发在 worktree/feature 分支 |
| 🚫-4 | 引入未确认的依赖 | 必须经 tech_stack.md 确认 |
| 🚫-5 | 模块间直接代码耦合 | 必须通过集成层接口 |
| 🚫-6 | 不写测试就提交 | 测试是交付物的一部分 |
| 🚫-7 | 盲目修改冲突代码 | 发现文档/代码冲突必须先报告 |
| 🚫-8 | 跳过交付检查清单 | 必须完成所有交付检查项 |
| 🚫-9 | 篡改其他 Agent 的代码 | 每个 Agent 只改自己负责的范围 |
| 🚫-10 | 为了赶进度跳过流程 | 流程不可跳过，宁可延期 |
| 🚫-11 | 在不确定时做假设不留记录 | 假设必须记录在 progress.md |
| 🚫-12 | 破坏性修改不留说明 | breaking changes 必须在 progress.md 标注 |
| 🚫-13 | 未说明影响范围就重构 | 任何 refactor 类型变更 MUST 在 progress.md 中说明：影响哪些文件、哪些模块、哪些已有的测试用例、是否需要同步更新文档 |
| 🚫-14 | 引入新依赖不记录 | 引入任何新依赖（即使 tech_stack.md 已确认类型）MUST 在 progress.md 中记录：依赖名、版本、引入原因、替代方案评估 |
| 🚫-15 | 跳过检查清单直接写代码 | 检查清单（3.1）是强制前置条件，任何未完成检查清单的代码操作 MUST 回滚 |

---

## 十、需求不清楚时的处理规则 (Handling Ambiguity)

```
1. 先在 progress.md 中记录："需求不明确：[具体描述不清楚的地方]"
2. 记录自己的合理假设："假设：[具体内容]"
3. 将假设标记为 "⏳ 待确认"
4. 基于假设继续开发，但代码中对假设部分加注释
5. 在 progress.md 中创建 TODO，等待 PM / 产品确认
6. 确认后如有变更，更新文档，回溯修改代码
```

---

## 十一、文档与代码冲突时的处理规则 (Conflict Resolution)

```
1. 立即停止当前代码修改
2. 在 progress.md 中记录冲突详情：
   - 冲突文件和位置
   - 文档中描述的内容
   - 代码中实际的实现
   - 发现时间
3. 标记为 🔴 阻塞状态
4. 等待 PM / Architect Agent 决策：
   - 如果文档是正确的 → 修改代码以符合文档
   - 如果代码是正确的 → 更新文档以符合代码
   - 如果都不正确 → 重新评估需求，同时更新文档和代码
5. 决策后执行修改，更新 progress.md
```

---

## 十二、模块边界与集成说明 (Module Boundary & Integration)

### 12.1 macOS 系统模块

**职责范围**：
- 桌面环境（壁纸、图标排列）
- 窗口管理器（拖拽、缩放、最小化、最大化、多窗口层级）
- Dock 栏（图标、动画、启动/停止应用指示）
- 菜单栏（Apple 菜单、应用菜单、状态栏）
- Finder（文件浏览、图标/列表视图、侧边栏）
- 系统应用（终端、备忘录、Safari、计算器、照片等）
- 系统偏好设置
- 通知中心
- 启动台 (Launchpad)

**不包含**：
- 游戏的具体实现逻辑
- Voxel 渲染引擎

### 12.2 Minecraft 游戏模块

**职责范围**：
- Voxel 世界生成（地形、生物群落）
- 玩家控制（移动、跳跃、视角旋转）
- 方块交互（放置、破坏）
- 简单物理（重力、碰撞检测）
- 基础渲染（WebGL/WebGPU）
- 背包/物品栏 UI
- 简单合成系统

**不包含**：
- macOS 系统 UI 的实现
- 窗口管理逻辑

### 12.3 集成层接口

```typescript
// 游戏注册到 macOS 系统的接口
interface AppRegistration {
  appId: string;
  name: string;
  icon: string;
  launchComponent: React.ComponentType;
  defaultWindowSize: { width: number; height: number };
  capabilities: ('fullscreen' | 'resizable' | 'minimizable')[];
}

// macOS 系统提供给应用的服务接口
interface SystemServices {
  fileSystem: FileSystemAPI;
  notification: NotificationAPI;
  storage: StorageAPI;
  windowManager: WindowManagerAPI;
}
```

---

## 十三、提交规范 (Commit Convention)

```
格式: <type>(<scope>): <description>

type:
  feat     - 新功能
  fix      - Bug 修复
  docs     - 文档更新
  style    - 代码格式（不影响逻辑）
  refactor - 重构
  test     - 测试相关
  chore    - 构建/工具链

scope:
  desktop    - 桌面环境
  window     - 窗口管理
  dock       - Dock 栏
  finder     - Finder
  apps       - 系统应用
  game       - Minecraft 游戏
  shared     - 共享模块
  docs       - 文档
  ci         - CI/CD

示例:
  feat(desktop): implement wallpaper system with dynamic switching
  feat(game): add basic voxel terrain generation
  fix(window): resolve z-index stacking issue on drag
  docs(progress): update sprint 1 completion status
```

---

## 十四、版本与兼容性 (Version & Compatibility)

- **目标浏览器**: Chrome 120+, Safari 17+, Firefox 120+
- **最低分辨率**: 1280×720
- **推荐分辨率**: 1920×1080
- **响应式**: 优先桌面端，暂不支持移动端
- **Node.js**: >= 18.x（开发环境）
- **包管理器**: pnpm（首选）或 npm

---

## 十五、附录 (Appendix)

### A. 关键目录结构（预设）

```
macos/
├── claude.md                    # 本文件 - 项目宪法
├── README.md                    # 项目说明
├── package.json                 # 项目配置
├── docs/                        # 项目文档
│   ├── prd.md
│   ├── progress.md
│   ├── app_flow.md
│   ├── backend_structure.md
│   ├── frontend_guideline.md
│   ├── implementation_plan.md
│   └── tech_stack.md
├── src/
│   ├── system/                  # macOS 系统模块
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
│   │   ├── blocks/
│   │   └── ui/
│   ├── shared/                  # 共享模块
│   │   ├── types/
│   │   ├── interfaces/
│   │   ├── hooks/
│   │   └── utils/
│   └── integration/             # 集成层
│       ├── app-registry.ts
│       └── system-services.ts
├── tests/
└── public/
```

### B. 文档检查命令

```bash
# 检查所有文档是否存在
ls -la docs/

# 检查 progress.md 最后更新时间
stat -f "%Sm" docs/progress.md

# 检查当前 worktree 状态
git worktree list

# 检查当前分支
git branch --show-current
```

---

> **最后更新**: 2026-04-29
> **文档版本**: v1.1.0（审查补强版）
> **维护者**: Project Owner + PM Agent
> **下次审查**: 每个 Sprint 结束时审查并更新本文件