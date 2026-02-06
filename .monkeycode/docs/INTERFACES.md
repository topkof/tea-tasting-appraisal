# 接口定义

## 概述

本文档定义了品茶鉴茶系统中各个模块之间的接口规范，包括组件接口、服务接口和数据模型。

## AI服务接口

### 图像识别接口

**接口描述**: 上传茶叶图片，调用第三方AI服务识别茶叶种类

**方法**: `identifyTea(image: File): Promise<TeaIdentificationResult>`

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| image | File | 是 | 上传的茶叶图片文件 |

**返回值**:
```typescript
interface TeaIdentificationResult {
  teaType: string;           // 茶叶种类（如：龙井、普洱）
  confidence: number;        // 识别置信度 (0-1)
  origin: string;            // 产地
  category: string;          // 分类（绿茶、红茶、乌龙茶等）
  imageUrl?: string;         // 返回的图片URL（可选）
  metadata?: {               // 元数据（可选）
    uploadTime: string;
    fileSize: number;
  };
}
```

**异常**:
| 异常类型 | 描述 |
|---------|------|
| `InvalidImageError` | 图片格式不支持或图片损坏 |
| `ApiError` | API调用失败 |
| `NetworkError` | 网络连接失败 |

**示例**:
```typescript
const result = await aiService.identifyTea(imageFile);
console.log(result.teaType); // "龙井"
console.log(result.confidence); // 0.95
```

### 品质评测接口

**接口描述**: 根据识别结果，获取茶叶的品质评测信息

**方法**: `evaluateQuality(teaType: string, image?: File): Promise<QualityEvaluationResult>`

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| teaType | string | 是 | 茶叶种类 |
| image | File | 否 | 茶叶图片（可选，用于更精确的分析） |

**返回值**:
```typescript
interface QualityEvaluationResult {
  overallScore: number;      // 综合评分 (0-100)
  appearance: {              // 外观评价
    score: number;           // 外观评分
    description: string;     // 描述
    features: string[];      // 特征列表
  };
  aroma: {                   // 香气评价
    score: number;           // 香气评分
    description: string;     // 描述
    notes: string[];         // 香气笔记
  };
  taste: {                   // 口感评价
    score: number;           // 口感评分
    description: string;     // 描述
    characteristics: string[]; // 特征
  };
  grade: string;             // 等级（特级、一级、二级等）
  suggestions: string[];    // 改进建议
}
```

**示例**:
```typescript
const quality = await aiService.evaluateQuality('龙井');
console.log(quality.overallScore); // 92
console.log(quality.appearance.description);
```

### 冲泡建议接口

**接口描述**: 根据茶叶种类，提供冲泡建议

**方法**: `getBrewingGuide(teaType: string): Promise<BrewingGuide>`

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| teaType | string | 是 | 茶叶种类 |

**返回值**:
```typescript
interface BrewingGuide {
  temperature: number;       // 水温（摄氏度）
  time: number;             // 冲泡时间（秒）
  ratio: string;            // 茶水比
  steps: BrewingStep[];     // 冲泡步骤
  tips: string[];           // 注意事项
  tools: string[];          // 推荐工具
}

interface BrewingStep {
  order: number;            // 步骤顺序
  description: string;      // 步骤描述
  duration?: number;       // 持续时间（秒）
}
```

**示例**:
```typescript
const guide = await aiService.getBrewingGuide('龙井');
console.log(guide.temperature); // 85
console.log(guide.time); // 120 (2分钟)
console.log(guide.ratio); // "1:50"
```

## 存储服务接口

### 历史记录接口

**接口描述**: 管理用户的品茶历史记录

**方法列表**:

1. **保存记录**
   ```typescript
   saveRecord(record: TeaRecord): Promise<void>
   ```

   参数:
   ```typescript
   interface TeaRecord {
     id: string;              // 记录ID
     teaType: string;         // 茶叶种类
     timestamp: string;       // 时间戳
     identification: TeaIdentificationResult;
     quality?: QualityEvaluationResult;
     image?: string;          // 图片URL（Base64或URL）
   }
   ```

2. **获取所有记录**
   ```typescript
   getAllRecords(): Promise<TeaRecord[]>
   ```

3. **获取单个记录**
   ```typescript
   getRecord(id: string): Promise<TeaRecord | null>
   ```

4. **删除记录**
   ```typescript
   deleteRecord(id: string): Promise<void>
   ```

5. **清空所有记录**
   ```typescript
   clearAllRecords(): Promise<void>
   ```

## 前端组件接口

### ImageUploader 组件

**Props**:
```typescript
interface ImageUploaderProps {
  onImageSelect: (file: File) => void;  // 图片选择回调
  maxFileSize?: number;                  // 最大文件大小（字节）
  acceptedTypes?: string[];              // 接受的图片类型
  disabled?: boolean;                    // 是否禁用
}
```

**示例**:
```typescript
<ImageUploader
  onImageSelect={handleImageUpload}
  maxFileSize={5 * 1024 * 1024} // 5MB
  acceptedTypes={['image/jpeg', 'image/png']}
/>
```

### TeaInfo 组件

**Props**:
```typescript
interface TeaInfoProps {
  identificationResult: TeaIdentificationResult;
  qualityResult?: QualityEvaluationResult;
  loading?: boolean;
  error?: string;
}
```

**示例**:
```typescript
<TeaInfo
  identificationResult={result}
  qualityResult={quality}
  loading={false}
/>
```

### QualityReport 组件

**Props**:
```typescript
interface QualityReportProps {
  qualityResult: QualityEvaluationResult;
  showDetails?: boolean;  // 是否显示详细信息
}
```

**示例**:
```typescript
<QualityReport
  qualityResult={quality}
  showDetails={true}
/>
```

### BrewingGuide 组件

**Props**:
```typescript
interface BrewingGuideProps {
  guide: BrewingGuide;
  compact?: boolean;  // 紧凑模式
}
```

**示例**:
```typescript
<BrewingGuide
  guide={brewingGuide}
  compact={false}
/>
```

## 类型定义

### 通用类型

```typescript
// API响应基础类型
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 分页类型
interface Pagination<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

### 茶叶相关类型

```typescript
// 茶叶分类
enum TeaCategory {
  Green = 'green',           // 绿茶
  Black = 'black',           // 红茶
  Oolong = 'oolong',         // 乌龙茶
  White = 'white',           // 白茶
  Yellow = 'yellow',         // 黄茶
  Dark = 'dark',             // 黑茶（普洱等）
  Scented = 'scented'        // 花茶
}

// 茶叶种类
interface TeaType {
  name: string;
  category: TeaCategory;
  origin: string;
  description: string;
  characteristics: string[];
}

// 品质等级
enum QualityGrade {
  Special = 'special',       // 特级
  First = 'first',          // 一级
  Second = 'second',        // 二级
  Third = 'third',          // 三级
  Regular = 'regular'       // 普通
}
```

## 配置接口

### 环境变量

```bash
# AI服务配置
VITE_AI_SERVICE_URL=https://api.example.com
VITE_AI_API_KEY=your_api_key_here

# 应用配置
VITE_MAX_IMAGE_SIZE=5242880  # 5MB
VITE_ACCEPTED_IMAGE_TYPES=image/jpeg,image/png,image/webp

# 存储配置
VITE_STORAGE_QUOTA=10485760  # 10MB
VITE_MAX_RECORDS=100
```

### 应用配置

```typescript
interface AppConfig {
  aiService: {
    url: string;
    apiKey: string;
    timeout: number;
  };
  upload: {
    maxFileSize: number;
    acceptedTypes: string[];
  };
  storage: {
    quota: number;
    maxRecords: number;
  };
}
```

## 错误处理

### 错误类型

```typescript
// 自定义错误类
class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

// 具体错误类型
class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super('VALIDATION_ERROR', message, details);
  }
}

class ApiError extends AppError {
  constructor(message: string, details?: any) {
    super('API_ERROR', message, details);
  }
}

class StorageError extends AppError {
  constructor(message: string, details?: any) {
    super('STORAGE_ERROR', message, details);
  }
}
```

### 错误处理流程

```typescript
try {
  const result = await aiService.identifyTea(image);
} catch (error) {
  if (error instanceof ValidationError) {
    // 处理验证错误
    console.error('图片验证失败:', error.message);
  } else if (error instanceof ApiError) {
    // 处理API错误
    console.error('AI服务调用失败:', error.details);
  } else {
    // 处理其他错误
    console.error('未知错误:', error);
  }
}
```

## 第三方API集成规范

### 请求格式

所有第三方API请求必须遵循以下格式：

1. **请求头**:
   ```
   Content-Type: application/json
   Authorization: Bearer <API_KEY>
   ```

2. **请求体**:
   ```json
   {
     "image": "base64_encoded_image",
     "options": {
       "detail": true
     }
   }
   ```

### 响应格式

标准响应格式：

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "result": {...}
  }
}
```

错误响应格式：

```json
{
  "code": 1001,
  "message": "Invalid image format",
  "data": null
}
```

### 超时与重试

- **超时设置**: 30秒
- **重试策略**: 失败后重试2次，间隔1秒
- **限流处理**: 遵守API限流要求（如：100次/分钟）
