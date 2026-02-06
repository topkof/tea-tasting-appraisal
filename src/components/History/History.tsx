import { useState, useEffect } from 'react';
import { storageService } from '@/services/storageService';
import type { TeaRecord } from '@/types';

interface HistoryProps {
  onSelectRecord?: (record: TeaRecord) => void;
}

export const History: React.FC<HistoryProps> = ({ onSelectRecord }) => {
  const [records, setRecords] = useState<TeaRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [storageUsage, setStorageUsage] = useState({ used: 0, total: 0, percentage: 0 });

  useEffect(() => {
    loadRecords();
    loadStorageUsage();
  }, []);

  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await storageService.getAllRecords();
      setRecords(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载历史记录失败');
    } finally {
      setLoading(false);
    }
  };

  const loadStorageUsage = () => {
    const usage = storageService.getStorageUsage();
    setStorageUsage(usage);
  };

  const handleDeleteRecord = async (id: string) => {
    if (!confirm('确定要删除这条记录吗？')) {
      return;
    }

    try {
      await storageService.deleteRecord(id);
      await loadRecords();
      loadStorageUsage();
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除记录失败');
    }
  };

  const handleClearAll = async () => {
    if (!confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
      return;
    }

    try {
      await storageService.clearAllRecords();
      await loadRecords();
      loadStorageUsage();
    } catch (err) {
      setError(err instanceof Error ? err.message : '清空记录失败');
    }
  };

  if (loading) {
    return <div className="history loading">加载历史记录中...</div>;
  }

  return (
    <div className="history">
      <div className="history-header">
        <h2 className="history-title">历史记录</h2>
        <div className="storage-info">
          <span>存储使用: {storageUsage.percentage.toFixed(1)}%</span>
          {records.length > 0 && (
            <button className="clear-all-button" onClick={handleClearAll}>
              清空全部
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {records.length === 0 ? (
        <div className="empty-state">暂无历史记录</div>
      ) : (
        <div className="records-list">
          {records.map((record) => (
            <div key={record.id} className="record-item" onClick={() => onSelectRecord?.(record)}>
              <div className="record-header">
                <h3 className="record-name">{record.teaType}</h3>
                <span className="record-date">
                  {new Date(record.timestamp).toLocaleString('zh-CN')}
                </span>
              </div>

              {record.image && (
                <img src={record.image} alt={record.teaType} className="record-image" />
              )}

              <div className="record-details">
                <span className="record-category">{record.identification.category}</span>
                <span className="record-origin">产地: {record.identification.origin}</span>
                <span className="record-confidence">
                  置信度: {(record.identification.confidence * 100).toFixed(1)}%
                </span>
              </div>

              {record.quality && (
                <div className="record-quality">
                  <span className="quality-score">综合评分: {record.quality.overallScore}</span>
                  <span className="quality-grade">等级: {record.quality.grade}</span>
                </div>
              )}

              <button
                className="delete-record-button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteRecord(record.id);
                }}
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
