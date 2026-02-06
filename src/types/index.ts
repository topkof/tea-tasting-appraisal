export interface TeaIdentificationResult {
  teaType: string;
  confidence: number;
  origin: string;
  category: string;
  imageUrl?: string;
  metadata?: {
    uploadTime: string;
    fileSize: number;
  };
}

export interface QualityEvaluationResult {
  overallScore: number;
  appearance: {
    score: number;
    description: string;
    features: string[];
  };
  aroma: {
    score: number;
    description: string;
    notes: string[];
  };
  taste: {
    score: number;
    description: string;
    characteristics: string[];
  };
  grade: string;
  suggestions: string[];
  brewingGuide: BrewingGuide;
}

export interface BrewingGuide {
  temperature: number;
  time: number;
  ratio: string;
  steps: BrewingStep[];
  tips: string[];
  tools: string[];
}

export interface BrewingStep {
  order: number;
  description: string;
  duration?: number;
}

export interface TeaRecord {
  id: string;
  teaType: string;
  timestamp: string;
  identification: TeaIdentificationResult;
  quality?: QualityEvaluationResult;
  image?: string;
}

export enum TeaCategory {
  Green = 'green',
  Black = 'black',
  Oolong = 'oolong',
  White = 'white',
  Yellow = 'yellow',
  Dark = 'dark',
  Scented = 'scented',
}

export enum QualityGrade {
  Special = 'special',
  First = 'first',
  Second = 'second',
  Third = 'third',
  Regular = 'regular',
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface AppConfig {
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

export interface AppError {
  code: string;
  message: string;
  details?: any;
}
