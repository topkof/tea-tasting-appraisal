# 开发指南

## 项目目的

品茶鉴茶是一个基于AI的茶叶识别与评测Web应用，帮助茶文化学习者通过图像识别技术了解茶叶种类、品质，并获得专业的冲泡建议。

**核心职责**:
- 提供茶叶图像识别功能
- 展示茶叶品质评测报告
- 提供专业的冲泡建议
- 管理用户的品茶历史记录

**相关系统**:
- 第三方AI服务（百度AI/腾讯AI/阿里云视觉）- 提供图像识别和品质分析能力
- 浏览器本地存储 - 存储用户数据和历史记录

## 环境搭建

### 前置条件

- Node.js >= 18.0.0
- npm >= 9.0.0 或 yarn >= 1.22.0
- 第三方AI服务账号（百度AI/腾讯AI/阿里云视觉）

### 安装

```bash
# 克隆仓库
git clone <repository-url>
cd 品茶鉴茶

# 安装依赖
npm install

# 配置环境
cp .env.example .env
# 编辑 .env 填入你的配置
```

### 环境变量

| 变量 | 必需 | 描述 | 示例 |
|------|------|------|------|
| `VITE_AI_SERVICE_URL` | 是 | AI服务API地址 | `https://api.example.com` |
| `VITE_AI_API_KEY` | 是 | AI服务API密钥 | `sk-xxxxxxxxxxxx` |
| `VITE_MAX_IMAGE_SIZE` | 否 | 最大图片大小（字节） | `5242880` |
| `VITE_ACCEPTED_IMAGE_TYPES` | 否 | 接受的图片类型 | `image/jpeg,image/png` |
| `VITE_STORAGE_QUOTA` | 否 | 本地存储配额（字节） | `10485760` |

⚠️ **绝不提交密钥**。使用 `.env` 文件或环境变量管理密钥。

### 运行

```bash
# 开发服务器
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview

# 运行测试
npm run test

# 运行测试覆盖率
npm run test:coverage
```

## 开发工作流

### 代码质量工具

| 工具 | 命令 | 目的 |
|------|------|------|
| TypeScript | `npm run typecheck` | 类型检查 |
| ESLint | `npm run lint` | 代码检查 |
| Prettier | `npm run format` | 代码格式化 |
| Vitest | `npm run test` | 单元/集成测试 |

### 提交前检查

这些会在提交时自动运行：
1. TypeScript类型检查
2. ESLint代码检查
3. Prettier格式检查
4. 单元测试

手动运行: `npm run validate`

### 分支策略

- `main` - 生产就绪代码
- `develop` - 开发分支
- `feature/*` - 新功能
- `fix/*` - Bug修复

### Pull Request流程

1. 从 `develop` 创建功能分支
2. 编写代码和测试
3. 运行 `npm run validate`
4. 创建PR并填写描述
5. 处理审查反馈
6. Squash合并到 `develop`

## 常见任务

### 添加新的AI服务提供商

**需修改的文件**:
1. `src/services/aiService.ts` - 添加新的服务集成
2. `src/services/config.ts` - 添加配置
3. `.env.example` - 添加环境变量示例

**步骤**:
1. 在 `aiService.ts` 中添加新的服务类
2. 实现统一的接口（identifyTea, evaluateQuality, getBrewingGuide）
3. 在配置中添加服务选项
4. 添加单元测试
5. 更新文档

**示例提交**: `feat(ai): add support for Aliyun Vision API`

### 添加新的茶叶种类数据

**需修改的文件**:
1. `src/utils/constants.ts` - 添加茶叶数据
2. `src/types/index.ts` - 更新类型定义（如需要）

**步骤**:
1. 在 `constants.ts` 中添加茶叶种类数据
2. 包含冲泡建议、特点等信息
3. 更新相关类型定义
4. 添加测试验证数据

**示例提交**: `feat(data): add new tea types - 白茶`

### 优化图片处理

**需修改的文件**:
1. `src/utils/imageHelper.ts` - 图片处理逻辑
2. `src/components/ImageUploader/` - 上传组件

**步骤**:
1. 实现图片压缩算法
2. 添加图片格式转换
3. 优化上传性能
4. 添加单元测试
5. 性能测试和优化

**示例提交**: `optimize(image): implement lazy loading and compression`

### 添加历史记录搜索功能

**需修改的文件**:
1. `src/services/storageService.ts` - 存储服务
2. `src/components/History/` - 历史记录组件
3. `src/types/index.ts` - 类型定义

**步骤**:
1. 在存储服务中添加搜索方法
2. 实现搜索算法（按茶叶种类、时间等）
3. 在UI中添加搜索框
4. 添加测试
5. 更新文档

**示例提交**: `feat(history): add search and filter functionality`

### 修复Bug

**流程**:
1. 编写复现bug的失败测试
2. 在代码中定位根因
3. 用最小改动修复
4. 验证测试通过
5. 检查其他地方是否有类似问题

**示例提交**: `fix(ai): handle API timeout gracefully`

### 添加单元测试

**需创建的文件**:
1. `tests/services/aiService.test.ts`
2. `tests/components/ImageUploader.test.tsx`

**步骤**:
1. 创建测试文件
2. 编写测试用例（使用vitest）
3. Mock外部依赖（API、存储等）
4. 运行测试确保通过
5. 检查覆盖率

**示例提交**: `test(ai): add unit tests for aiService`

## 编码规范

### 文件组织
- 每个组件一个文件夹，包含 `index.tsx` 和 `styles.css`
- 服务文件按功能分组在 `services/` 目录
- 工具函数放在 `utils/` 目录
- 类型定义统一在 `types/index.ts`

### 命名

| 类型 | 约定 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `ImageUploader.tsx` |
| 服务文件 | camelCase | `aiService.ts` |
| 组件 | PascalCase | `ImageUploader` |
| 函数 | camelCase | `identifyTea` |
| 常量 | SCREAMING_SNAKE | `MAX_IMAGE_SIZE` |
| 接口/类型 | PascalCase | `TeaIdentificationResult` |

### 错误处理

```typescript
// 推荐：特定错误类型
throw new ValidationError('Invalid image format');

// 避免：通用错误
throw new Error('Something went wrong');

// 推荐：异步错误处理
try {
  const result = await aiService.identifyTea(image);
  return result;
} catch (error) {
  if (error instanceof ApiError) {
    // 处理API错误
  }
  throw new AppError('Failed to identify tea', error);
}
```

### 日志

```typescript
// 使用适当的日志级别
console.debug()  // 开发详情
console.info()   // 正常操作
console.warn()   // 可恢复问题
console.error()  // 需要关注的故障

// 包含上下文
console.info('Tea identified', { teaType, confidence });
console.error('API call failed', { error, retryCount });
```

### 测试
- 测试文件: `[name].test.ts` 与源码同目录
- describe 块: 匹配类/函数名
- 测试名: "should [预期行为] when [条件]"

```typescript
describe('aiService', () => {
  describe('identifyTea', () => {
    it('should return tea type when valid image is provided', async () => {
      // Arrange
      const image = createMockImage();

      // Act
      const result = await aiService.identifyTea(image);

      // Assert
      expect(result.teaType).toBe('龙井');
      expect(result.confidence).toBeGreaterThan(0.9);
    });
  });
});
```

### React组件规范

```typescript
// 使用函数组件 + Hooks
import { useState, useCallback } from 'react';

interface Props {
  onImageSelect: (file: File) => void;
}

export const ImageUploader: React.FC<Props> = ({ onImageSelect }) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
      setPreview(URL.createObjectURL(file));
    }
  }, [onImageSelect]);

  return (
    <div className="image-uploader">
      {/* JSX */}
    </div>
  );
};
```

### TypeScript规范

```typescript
// 推荐：明确的类型定义
interface TeaRecord {
  id: string;
  teaType: string;
  timestamp: Date;
}

// 避免：使用any
const data: any = {};

// 推荐：使用联合类型
type TeaCategory = 'green' | 'black' | 'oolong' | 'white';

// 推荐：使用泛型
function fetchData<T>(url: string): Promise<T> {
  // 实现
}
```

## 部署

### 构建生产版本

```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

### 静态托管部署

#### Vercel

```bash
# 安装Vercel CLI
npm install -g vercel

# 部署
vercel --prod
```

#### Netlify

```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 构建并部署
netlify deploy --prod
```

#### GitHub Pages

```bash
# 更新 vite.config.ts
base: '/品茶鉴茶/'

# 构建
npm run build

# 推送到gh-pages分支
git subtree push --prefix dist origin gh-pages
```

### 环境变量配置

在生产环境中配置以下环境变量：

- `VITE_AI_SERVICE_URL`: 生产环境的AI服务地址
- `VITE_AI_API_KEY`: 生产环境的API密钥
- `VITE_MAX_IMAGE_SIZE`: 生产环境的图片大小限制

### 性能优化

1. **代码分割**: 使用React.lazy和Suspense
2. **图片优化**: 使用WebP格式，懒加载
3. **缓存策略**: 合理设置HTTP缓存头
4. **CDN加速**: 静态资源使用CDN
5. **压缩**: 启用Gzip压缩

## 故障排除

### 常见问题

**问题**: 图片上传失败
- 检查图片格式和大小是否符合要求
- 查看浏览器控制台错误信息
- 检查网络连接

**问题**: AI识别失败
- 验证API密钥是否正确
- 检查API服务是否正常运行
- 查看API调用日志

**问题**: 本地存储失败
- 检查浏览器是否启用了Local Storage
- 检查存储配额是否已满
- 尝试清除浏览器缓存

### 调试技巧

1. **使用React DevTools**: 检查组件状态和props
2. **使用Chrome DevTools Network**: 查看API请求
3. **使用console.log**: 输出调试信息
4. **使用断点调试**: 在VSCode中设置断点

## 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: add AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

### 提交信息规范

遵循Conventional Commits规范：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型:
- `feat`: 新功能
- `fix`: Bug修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行）
- `refactor`: 重构（不是新功能也不是修复）
- `test`: 添加测试
- `chore`: 构建过程或辅助工具的变动
