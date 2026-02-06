import { useState, useCallback } from 'react';
import { InvalidImageError } from '@/utils/errors';
import { validateImageFile } from '@/utils/imageHelper';
import { MAX_IMAGE_SIZE, ACCEPTED_IMAGE_TYPES } from '@/utils/constants';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  maxFileSize?: number;
  acceptedTypes?: string[];
  disabled?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageSelect,
  maxFileSize = MAX_IMAGE_SIZE,
  acceptedTypes = ACCEPTED_IMAGE_TYPES,
  disabled = false,
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = useCallback(
    (file: File) => {
      setError(null);

      try {
        if (!validateImageFile(file)) {
          throw new InvalidImageError(
            `不支持的文件格式或文件过大。最大支持 ${maxFileSize / (1024 * 1024)}MB`
          );
        }

        onImageSelect(file);
        setPreview(URL.createObjectURL(file));
      } catch (err) {
        setError(err instanceof Error ? err.message : '文件验证失败');
      }
    },
    [onImageSelect, maxFileSize]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleClear = useCallback(() => {
    setPreview(null);
    setError(null);
  }, []);

  return (
    <div className="image-uploader">
      {!preview ? (
        <div
          className={`upload-zone ${isDragging ? 'dragging' : ''} ${disabled ? 'disabled' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            type="file"
            id="image-upload"
            accept={acceptedTypes.join(',')}
            onChange={handleInputChange}
            disabled={disabled}
            style={{ display: 'none' }}
          />
          <label htmlFor="image-upload" className="upload-label">
            <svg
              className="upload-icon"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <div className="upload-text">
              <p>点击或拖拽上传茶叶图片</p>
              <p className="upload-hint">
                支持 {acceptedTypes.join(', ')} 格式，最大 {maxFileSize / (1024 * 1024)}MB
              </p>
            </div>
          </label>
        </div>
      ) : (
        <div className="preview-container">
          <img src={preview} alt="预览" className="preview-image" />
          <button className="clear-button" onClick={handleClear}>
            重新上传
          </button>
        </div>
      )}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};
