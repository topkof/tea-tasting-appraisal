import { AppError } from '@/types';

export class ValidationError extends Error implements AppError {
  code = 'VALIDATION_ERROR';
  details?: any;

  constructor(message: string, details?: any) {
    super(message);
    this.name = 'ValidationError';
    this.details = details;
  }
}

export class ApiError extends Error implements AppError {
  code = 'API_ERROR';
  details?: any;

  constructor(message: string, details?: any) {
    super(message);
    this.name = 'ApiError';
    this.details = details;
  }
}

export class StorageError extends Error implements AppError {
  code = 'STORAGE_ERROR';
  details?: any;

  constructor(message: string, details?: any) {
    super(message);
    this.name = 'StorageError';
    this.details = details;
  }
}

export class InvalidImageError extends Error implements AppError {
  code = 'INVALID_IMAGE_ERROR';
  details?: any;

  constructor(message: string, details?: any) {
    super(message);
    this.name = 'InvalidImageError';
    this.details = details;
  }
}

export class NetworkError extends Error implements AppError {
  code = 'NETWORK_ERROR';
  details?: any;

  constructor(message: string, details?: any) {
    super(message);
    this.name = 'NetworkError';
    this.details = details;
  }
}
