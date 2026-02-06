import { StorageError } from '@/utils/errors';
import { STORAGE_QUOTA, MAX_RECORDS } from '@/utils/constants';
import type { TeaRecord } from '@/types';

const STORAGE_KEY = 'tea_records';
const STORAGE_PREFIX = 'tea_image_';

export const storageService = {
  saveRecord: async (record: TeaRecord): Promise<void> => {
    try {
      const records = await storageService.getAllRecords();
      records.unshift(record);

      if (records.length > MAX_RECORDS) {
        records.length = MAX_RECORDS;
      }

      const data = JSON.stringify(records);
      const dataSize = new Blob([data]).size;

      if (dataSize > STORAGE_QUOTA) {
        throw new StorageError('存储空间不足，请清理历史记录');
      }

      localStorage.setItem(STORAGE_KEY, data);

      if (record.image) {
        localStorage.setItem(`${STORAGE_PREFIX}${record.id}`, record.image);
      }
    } catch (error) {
      if (error instanceof StorageError) {
        throw error;
      }
      throw new StorageError('保存记录失败', error);
    }
  },

  getAllRecords: async (): Promise<TeaRecord[]> => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return [];
      }

      const records: TeaRecord[] = JSON.parse(data);
      return records.map((record) => ({
        ...record,
        image: localStorage.getItem(`${STORAGE_PREFIX}${record.id}`) || undefined,
      }));
    } catch (error) {
      throw new StorageError('读取记录失败', error);
    }
  },

  getRecord: async (id: string): Promise<TeaRecord | null> => {
    try {
      const records = await storageService.getAllRecords();
      const record = records.find((r) => r.id === id);

      if (!record) {
        return null;
      }

      return record;
    } catch (error) {
      throw new StorageError('读取记录失败', error);
    }
  },

  deleteRecord: async (id: string): Promise<void> => {
    try {
      const records = await storageService.getAllRecords();
      const filteredRecords = records.filter((r) => r.id !== id);

      const data = JSON.stringify(filteredRecords);
      localStorage.setItem(STORAGE_KEY, data);
      localStorage.removeItem(`${STORAGE_PREFIX}${id}`);
    } catch (error) {
      throw new StorageError('删除记录失败', error);
    }
  },

  clearAllRecords: async (): Promise<void> => {
    try {
      const records = await storageService.getAllRecords();

      for (const record of records) {
        localStorage.removeItem(`${STORAGE_PREFIX}${record.id}`);
      }

      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      throw new StorageError('清空记录失败', error);
    }
  },

  getStorageUsage: (): { used: number; total: number; percentage: number } => {
    let used = 0;

    for (const key in localStorage) {
      if (key.startsWith(STORAGE_KEY) || key.startsWith(STORAGE_PREFIX)) {
        used += localStorage[key].length * 2;
      }
    }

    return {
      used,
      total: STORAGE_QUOTA,
      percentage: (used / STORAGE_QUOTA) * 100,
    };
  },
};
