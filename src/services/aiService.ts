import axios from 'axios';
import { ApiError, NetworkError } from '@/utils/errors';
import { fileToBase64 } from '@/utils/imageHelper';
import type {
  TeaIdentificationResult,
  QualityEvaluationResult,
  BrewingGuide,
  ApiResponse,
} from '@/types';

const API_URL = import.meta.env.VITE_AI_SERVICE_URL || 'https://api.example.com';
const API_KEY = import.meta.env.VITE_AI_API_KEY || '';
const TIMEOUT = 30000;

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      throw new NetworkError('请求超时，请重试');
    }
    if (error.response) {
      throw new ApiError(
        `API错误: ${error.response.data?.message || '未知错误'}`,
        error.response.data
      );
    } else if (error.request) {
      throw new NetworkError('网络连接失败，请检查网络');
    } else {
      throw new ApiError('请求配置错误', error.message);
    }
  }
);

export const aiService = {
  identifyTea: async (image: File): Promise<TeaIdentificationResult> => {
    try {
      const base64Image = await fileToBase64(image);

      const response = await apiClient.post<ApiResponse<TeaIdentificationResult>>(
        '/api/tea/identify',
        {
          image: base64Image,
        }
      );

      if (!response.data.success) {
        throw new ApiError(response.data.error || '识别失败');
      }

      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError || error instanceof NetworkError) {
        throw error;
      }
      throw new ApiError('茶叶识别失败', error);
    }
  },

  evaluateQuality: async (teaType: string, image?: File): Promise<QualityEvaluationResult> => {
    try {
      const payload: any = { teaType };
      if (image) {
        payload.image = await fileToBase64(image);
      }

      const response = await apiClient.post<ApiResponse<QualityEvaluationResult>>(
        '/api/tea/quality',
        payload
      );

      if (!response.data.success) {
        throw new ApiError(response.data.error || '评测失败');
      }

      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError || error instanceof NetworkError) {
        throw error;
      }
      throw new ApiError('品质评测失败', error);
    }
  },

  getBrewingGuide: async (teaType: string): Promise<BrewingGuide> => {
    try {
      const response = await apiClient.get<ApiResponse<BrewingGuide>>(
        `/api/tea/brewing-guide/${encodeURIComponent(teaType)}`
      );

      if (!response.data.success) {
        throw new ApiError(response.data.error || '获取冲泡建议失败');
      }

      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError || error instanceof NetworkError) {
        throw error;
      }
      throw new ApiError('获取冲泡建议失败', error);
    }
  },
};
