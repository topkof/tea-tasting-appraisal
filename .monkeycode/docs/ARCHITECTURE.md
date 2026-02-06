# 架构设计

## 系统概述

品茶鉴茶系统是一个前端驱动的Web应用，通过调用第三方AI服务实现茶叶识别和品质评测功能。系统采用前后端分离架构，前端负责用户交互和展示，通过API网关集成第三方AI服务。数据存储采用浏览器本地存储（LocalStorage/IndexedDB），确保用户隐私。

**核心能力**:
- 图像上传与预处理
- AI茶叶识别与品质分析
- 智能冲泡建议生成
- 本地历史记录管理

## 技术栈

**前端框架**
- React 18 - UI框架
- TypeScript - 类型安全
- Vite - 构建工具

**AI服务集成**
- 百度AI图像识别 / 腾讯AI / 阿里云视觉智能 - 第三方AI服务
- Axios - HTTP客户端

**状态管理**
- React Context API - 全局状态管理

**数据存储**
- LocalStorage - 历史记录和偏好设置
- IndexedDB - 图像缓存（可选）

**UI组件**
- Ant Design / Chakra UI - UI组件库

**开发工具**
- ESLint - 代码检查
- Prettier - 代码格式化
- Vitest - 单元测试

## 项目结构

```
品茶鉴茶/
├── src/
│   ├── components/         # UI组件
│   │   ├── ImageUploader/  # 图片上传组件
│   │   ├── TeaInfo/        # 茶叶信息展示
│   │   ├── QualityReport/ # 品质评测报告
│   │   └── BrewingGuide/  # 冲泡建议
│   ├── services/           # 业务逻辑
│   │   ├── aiService.ts    # AI服务集成
│   │   └── storageService.ts # 本地存储
│   ├── types/              # TypeScript类型定义
│   │   └── index.ts
│   ├── utils/              # 工具函数
│   │   ├── imageHelper.ts  # 图像处理
│   │   └── constants.ts    # 常量定义
│   ├── App.tsx             # 应用入口
│   └── main.tsx            # 主入口文件
├── public/                 # 静态资源
│   └── images/             # 图片资源
├── tests/                  # 测试文件
├── .env.example            # 环境变量示例
├── vite.config.ts          # Vite配置
├── tsconfig.json          # TypeScript配置
└── package.json           # 依赖配置
```

**入口点**
- `src/main.tsx` - 应用启动
- `src/App.tsx` - 根组件
- `src/services/aiService.ts` - AI服务接口

## 核心模块

### ImageUploader 组件
**目的**: 处理图片上传和预览
**位置**: `src/components/ImageUploader/`
**关键文件**: `ImageUploader.tsx`, `ImageUploader.css`
**依赖**: React, LocalStorage
**被依赖**: App.tsx

### TeaInfo 组件
**目的**: 展示识别出的茶叶信息
**位置**: `src/components/TeaInfo/`
**关键文件**: `TeaInfo.tsx`, `TeaInfo.types.ts`
**依赖**: aiService, LocalStorage
**被依赖**: App.tsx

### QualityReport 组件
**目的**: 展示茶叶品质评测报告
**位置**: `src/components/QualityReport/`
**关键文件**: `QualityReport.tsx`
**依赖**: aiService
**被依赖**: TeaInfo

### BrewingGuide 组件
**目的**: 提供冲泡建议
**位置**: `src/components/BrewingGuide/`
**关键文件**: `BrewingGuide.tsx`
**依赖**: types
**被依赖**: TeaInfo

### AI 服务
**目的**: 封装第三方AI服务调用
**位置**: `src/services/aiService.ts`
**关键文件**: `aiService.ts`, `config.ts`
**依赖**: 第三方AI SDK, Axios
**被依赖**: TeaInfo, QualityReport

### 存储服务
**目的**: 管理本地数据存储
**位置**: `src/services/storageService.ts`
**关键文件**: `storageService.ts`
**依赖**: LocalStorage, IndexedDB
**被依赖**: 所有组件

## 系统架构图

```mermaid
flowchart LR
    subgraph 用户界面
        Upload[图片上传]
        Info[茶叶信息]
        Quality[品质评测]
        Brewing[冲泡建议]
        History[历史记录]
    end

    subgraph 前端服务
        ImageHandler[图像处理]
        StateManager[状态管理]
        StorageManager[本地存储]
    end

    subgraph 外部服务
        AIApi[AI识别API]
        QualityApi[品质评测API]
    end

    Upload --> ImageHandler
    ImageHandler --> AIApi
    AIApi --> Info
    Info --> Quality
    Quality --> QualityApi
    QualityApi --> Quality
    Info --> Brewing
    Quality --> Brewing

    ImageHandler --> StateManager
    Info --> StorageManager
    Quality --> StorageManager
    History --> StorageManager
    StorageManager --> History

    StateManager --> Info
    StateManager --> Quality
    StateManager --> Brewing
```

## 核心流程

### 茶叶识别流程

```mermaid
sequenceDiagram
    participant User
    participant Upload as ImageUploader
    participant Handler as ImageHandler
    participant AI as AIApi
    participant Info as TeaInfo
    participant Storage as StorageManager

    User->>Upload: 上传茶叶图片
    Upload->>Handler: 图片预处理
    Handler->>Handler: 压缩、格式转换
    Handler->>AI: 调用识别API
    AI-->>Handler: 返回识别结果
    Handler->>Info: 展示茶叶信息
    Info->>AI: 获取品质评测
    AI-->>Info: 返回评测结果
    Info->>Storage: 保存历史记录
    Storage-->>User: 更新历史记录列表
```

### 数据存储流程

```mermaid
flowchart LR
    subgraph 用户操作
        Action[用户操作]
    end

    subgraph 数据处理
        Validate[数据验证]
        Serialize[序列化]
    end

    subgraph 存储层
        Storage[LocalStorage]
        Cache[IndexedDB]
    end

    subgraph 读取流程
        Retrieve[读取数据]
        Deserialize[反序列化]
        Display[展示数据]
    end

    Action --> Validate
    Validate --> Serialize
    Serialize --> Storage
    Serialize --> Cache

    Retrieve --> Cache
    Cache --> Deserialize
    Deserialize --> Display
    Retrieve --> Storage
    Storage --> Deserialize
```

## 设计决策

### 为什么选择第三方AI服务而非自建模型？
1. **快速开发**: 第三方AI服务提供成熟的API，无需训练和部署模型
2. **成本效益**: 避免了GPU服务器、模型训练等高额成本
3. **准确性保证**: 百度、腾讯等大厂的AI服务经过大规模数据训练，识别准确率更高
4. **维护简单**: 无需维护模型更新，由服务商负责

### 为什么选择浏览器本地存储？
1. **隐私保护**: 用户数据不存储在服务器，保护隐私
2. **无需后端**: 降低开发成本和部署复杂度
3. **离线可用**: 用户可以查看历史记录，无需网络连接
4. **快速访问**: 本地数据读取速度快

### 为什么选择React + TypeScript？
1. **类型安全**: TypeScript提供静态类型检查，减少运行时错误
2. **生态丰富**: React生态系统成熟，组件库和工具丰富
3. **开发效率**: 热重载、组件化开发提高开发效率
4. **社区支持**: 大量教程和问题解决方案

### 前端服务架构的优势
1. **简化部署**: 只需部署静态文件，无需服务器
2. **成本低廉**: 可托管在CDN或静态托管平台
3. **扩展性强**: 可轻松添加新功能和集成其他API
4. **用户体验好**: 前端渲染，响应快速

## 安全考虑

1. **API密钥管理**: 第三方API密钥通过环境变量配置，不暴露在前端代码
2. **图片验证**: 验证上传的图片格式和大小，防止恶意文件
3. **数据加密**: 敏感数据在本地存储时使用加密
4. **HTTPS强制**: 生产环境强制使用HTTPS，保护数据传输安全
