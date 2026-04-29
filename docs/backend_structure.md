# 后端架构文档 (Backend Structure)

> **文档版本**: v1.1.0（产品定位更新）
> **最后更新**: 2026-04-29
> **维护者**: Architect Agent
> **关联文档**: claude.md#十二、tech_stack.md、prd.md#七

---

## 一、结论：MVP 阶段无需后端

> **本项目 MVP 阶段为纯前端项目，不依赖任何后端服务。**

### 1.1 判断依据

| 考量 | 说明 |
|------|------|
| 用户系统 | MVP 不需要登录/注册，无用户身份需求 |
| 数据持久化 | 游戏存档、用户偏好可使用浏览器本地存储 |
| 多人联机 | MVP 不支持多人，无需实时通信 |
| 内容分发 | 静态资源可由 CDN 或静态站点托管直接提供 |
| 计算密集 | Voxel 世界生成在玩家端完成，无需服务端计算 |

### 1.2 MVP 架构

```
┌─────────────────────────────────────────┐
│           浏览器 (Client)                │
│                                         │
│  ┌──────────┐  ┌──────────┐            │
│  │ macOS UI │  │ Minecraft│            │
│  │ System   │  │ Game     │            │
│  └────┬─────┘  └────┬─────┘            │
│       │              │                  │
│  ┌────▼──────────────▼─────┐            │
│  │     Integration Layer    │            │
│  └────────────┬────────────┘            │
│               │                         │
│  ┌────────────▼────────────┐            │
│  │    Local Storage Layer   │            │
│  │  localStorage +          │            │
│  │  IndexedDB +             │            │
│  │  In-Memory FS            │            │
│  └─────────────────────────┘            │
│                                         │
│         无后端服务依赖                    │
└─────────────────────────────────────────┘
```

---

## 二、本地存储方案

### 2.1 存储分层

| 数据类型 | 存储方案 | 原因 |
|---------|---------|------|
| 用户偏好（壁纸、Dock 配置） | localStorage | 数据量小，读取频繁，同步读取 |
| 虚拟文件系统 | 内存 + localStorage | 结构化数据，需要树形查询 |
| 游戏存档（世界数据、玩家位置） | IndexedDB | 数据量大（可达 MB 级），异步读写 |
| 游戏设置（视距、灵敏度） | localStorage | 数据量小 |
| 临时状态（当前窗口位置） | 内存（Zustand store） | 刷新即丢失，无需持久化 |

### 2.2 localStorage 使用规范

```
规则 LS-1: 单个 key 的值 MUST NOT 超过 5MB（localStorage 安全上限）
规则 LS-2: 所有 localStorage key MUST 使用项目前缀：macos-web:xxx
规则 LS-3: 写入前 MUST 序列化 (JSON.stringify)
规则 LS-4: 读取时 MUST 做 try-catch 保护（防止 JSON 解析失败）
规则 LS-5: 关键数据写入后 MUST 验证写入成功
```

Key 命名规范：

```
macos-web:desktop:wallpaper        # 壁纸配置
macos-web:dock:config              # Dock 应用列表
macos-web:finder:sidebar-width     # Finder 侧边栏宽度
macos-web:game:settings            # 游戏设置
```

### 2.3 IndexedDB 使用规范

```
规则 IDB-1: 使用 IndexedDB 存储游戏存档
规则 IDB-2: 数据库名：macos-web-db
规则 IDB-3: 对象存储 (ObjectStore) 按功能划分：
            - game-saves（游戏存档）
            - game-worlds（世界区块数据）
规则 IDB-4: 使用前 MUST 做浏览器兼容性检查
规则 IDB-5: 所有操作 MUST 做错误处理（try-catch + 降级方案）
规则 IDB-6: [Assumption] 推荐使用 idb 库（轻量 IndexedDB wrapper）简化操作
```

### 2.4 虚拟文件系统（纯模拟）

```
规则 VFS-1: 文件系统纯内存实现，MUST NOT 使用浏览器 File System API，MUST NOT 操作宿主操作系统的真实文件系统
规则 VFS-2: 根目录结构：

/
├── Users/
│   └── user/
│       ├── Desktop/       # 桌面文件
│       ├── Documents/     # 文档
│       ├── Downloads/     # 下载
│       ├── Applications/  # 应用（指向已注册应用）
│       └── Pictures/      # 图片（壁纸资源）
├── Applications/          # 系统应用
└── System/                # 系统文件（只读）

规则 VFS-3: 文件系统数据结构 MUST 支持树形遍历
规则 VFS-4: 文件系统变更 MUST 触发 UI 更新（通过 store 响应式）
规则 VFS-5: 关键操作（创建/删除/重命名）MUST 做合法性检查
```

---

## 三、后端预留能力

虽然 MVP 不需要后端，但架构设计 MUST 预留以下扩展点：

### 3.1 抽象层

```typescript
// 存储抽象层（未来可替换为 API 调用）
interface StorageAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<void>;
  list(prefix: string): Promise<string[]>;
}

// MVP 实现：LocalStorageAdapter
// 未来实现：CloudStorageAdapter（对接后端 API）
```

### 3.2 预留扩展点

| 扩展点 | 当前实现 | 未来替换为 |
|--------|---------|-----------|
| 存储 | localStorage / IndexedDB | 云存储 API |
| 用户认证 | 无 | OAuth / JWT |
| 游戏存档 | IndexedDB | 云存档服务 |
| 多人联机 | 无 | WebSocket / WebRTC |
| 内容更新 | 静态资源 | CMS / 动态 API |

---

## 四、未来可能需要的后端模块

> 以下模块在 MVP 完成后、产品有实际用户需求时再考虑引入。

### 4.1 用户服务

- 场景：需要用户账号、存档云同步
- 技术选型候选：Supabase Auth / Firebase Auth / 自建
- 引入条件：有超过 100 活跃用户

### 4.2 云存档服务

- 场景：用户换设备后能恢复游戏进度
- 技术选型候选：Firebase Realtime DB / Supabase
- 引入条件：用户反馈需要存档同步

### 4.3 多人联机服务

- 场景：多个玩家在同一 Minecraft 世界
- 技术选型候选：WebSocket Server / WebRTC P2P
- 引入条件：MVP 稳定后，有明确的多人需求

### 4.4 资源 CDN

- 场景：纹理、模型等静态资源需要全球加速
- 技术选型候选：Cloudflare / Vercel Edge / AWS CloudFront
- 引入条件：用户分布在不同地区

---

## 五、API 边界定义（预留）

> 以下 API 定义为未来后端引入时的参考，MVP 阶段不实现。

```
POST   /api/auth/register         # 用户注册
POST   /api/auth/login            # 用户登录
GET    /api/users/me              # 当前用户信息

GET    /api/saves                  # 获取存档列表
POST   /api/saves                  # 创建存档
PUT    /api/saves/:id              # 更新存档
DELETE /api/saves/:id              # 删除存档

GET    /api/settings               # 获取用户设置
PUT    /api/settings               # 更新用户设置

POST   /api/game/world/generate    # 服务端生成世界（如果需要）
WS     /api/game/multiplayer       # 多人游戏 WebSocket
```

> 以上 API 仅为预留设计，MVP 阶段 MUST NOT 实现任何后端服务。

---

## 六、引入后端的触发条件

当以下**任一条件**满足时，应重新评估是否引入后端：

1. 需要用户账号系统
2. 需要跨设备存档同步
3. 需要多人联机功能
4. 需要动态内容更新
5. 需要服务端计算（如大型世界预生成）
6. 用户量超过前端存储安全上限

---

## 七、待确认问题

| # | 问题 | 状态 | 备注 |
|---|------|------|------|
| QB-1 | 游戏存档用 localStorage 还是 IndexedDB？ | ⏳ 待确认 | 推荐 IndexedDB，容量更大 |
| QB-2 | 虚拟文件系统是否需要持久化？ | ⏳ 待确认 | MVP 暂定刷新后重置，用户文件为预设 |
| QB-3 | 是否需要使用 idb 库简化 IndexedDB 操作？ | ⏳ 待确认 | 需评估依赖大小 |
| QB-4 | 存储抽象层是否在 Phase 1 就实现？ | ⏳ 待确认 | 建议 Phase 1 实现简单版，Phase 4 完善 |

---

> **文档版本**: v1.0.0
> **最后更新**: 2026-04-29
> **下次审查**: Phase 1 开始前