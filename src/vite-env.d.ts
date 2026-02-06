/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AI_SERVICE_URL: string;
  readonly VITE_AI_API_KEY: string;
  readonly VITE_MAX_IMAGE_SIZE: string;
  readonly VITE_ACCEPTED_IMAGE_TYPES: string;
  readonly VITE_STORAGE_QUOTA: string;
  readonly VITE_MAX_RECORDS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
