import { useState } from 'react';
import { ImageUploader } from '@/components/ImageUploader';
import { TeaInfo } from '@/components/TeaInfo';
import { History } from '@/components/History';
import { aiService } from '@/services/aiService';
import { storageService } from '@/services/storageService';
import { fileToBase64 } from '@/utils/imageHelper';
import { ApiError } from '@/utils/errors';
import type { TeaIdentificationResult, QualityEvaluationResult, TeaRecord } from '@/types';
import './App.css';

function App() {
  const [identificationResult, setIdentificationResult] = useState<TeaIdentificationResult | null>(
    null
  );
  const [qualityResult, setQualityResult] = useState<QualityEvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleImageSelect = async (file: File) => {
    setIdentificationResult(null);
    setQualityResult(null);
    setError(null);
    setLoading(true);

    try {
      const identification = await aiService.identifyTea(file);
      setIdentificationResult(identification);

      const quality = await aiService.evaluateQuality(identification.teaType, file);
      setQualityResult(quality);

      const imageData = await fileToBase64(file);

      const record: TeaRecord = {
        id: Date.now().toString(),
        teaType: identification.teaType,
        timestamp: new Date().toISOString(),
        identification,
        quality,
        image: imageData,
      };

      await storageService.saveRecord(record);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('识别失败，请重试');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setIdentificationResult(null);
    setQualityResult(null);
    setError(null);
  };

  const handleSelectRecord = (record: TeaRecord) => {
    setIdentificationResult(record.identification);
    setQualityResult(record.quality || null);
    setError(null);
    setShowHistory(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>品茶鉴茶</h1>
        <p>AI 茶叶识别与评测工具</p>
      </header>

      <main className="app-main">
        {!showHistory ? (
          <>
            <div className="upload-section">
              <ImageUploader onImageSelect={handleImageSelect} disabled={loading} />

              {loading && (
                <div className="loading-overlay">
                  <div className="loading-spinner" />
                  <p>AI 识别中，请稍候...</p>
                </div>
              )}

              {error && (
                <div className="error-banner">
                  <p>{error}</p>
                  <button onClick={handleReset}>重试</button>
                </div>
              )}
            </div>

            {identificationResult && (
              <div className="result-section">
                <TeaInfo
                  identificationResult={identificationResult}
                  qualityResult={qualityResult || undefined}
                  loading={loading}
                  error={error || undefined}
                />
              </div>
            )}
          </>
        ) : (
          <History onSelectRecord={handleSelectRecord} />
        )}

        <div className="navigation">
          <button className="nav-button" onClick={() => setShowHistory(!showHistory)}>
            {showHistory ? '返回识别' : '查看历史记录'}
          </button>
        </div>
      </main>

      <footer className="app-footer">
        <p>品茶鉴茶 - 使用 AI 技术识别和评测茶叶品质</p>
      </footer>
    </div>
  );
}

export default App;
