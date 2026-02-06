import { QualityReport } from '../QualityReport';
import { BrewingGuide } from '../BrewingGuide';
import type { TeaIdentificationResult, QualityEvaluationResult } from '@/types';

interface TeaInfoProps {
  identificationResult: TeaIdentificationResult;
  qualityResult?: QualityEvaluationResult;
  loading?: boolean;
  error?: string;
}

export const TeaInfo: React.FC<TeaInfoProps> = ({
  identificationResult,
  qualityResult,
  loading = false,
  error,
}) => {
  const { teaType, confidence, origin, category } = identificationResult;

  return (
    <div className="tea-info">
      <div className="tea-header">
        <h2 className="tea-name">{teaType}</h2>
        <div className="tea-meta">
          <span className="tea-category">{category}</span>
          <span className="tea-origin">产地: {origin}</span>
        </div>
        <div className="confidence">
          <span className="confidence-label">识别置信度:</span>
          <span className="confidence-value">{(confidence * 100).toFixed(1)}%</span>
        </div>
      </div>

      {loading && <div className="loading">加载品质评测中...</div>}

      {error && <div className="error-message">{error}</div>}

      {qualityResult && (
        <>
          <QualityReport qualityResult={qualityResult} showDetails />
          <BrewingGuide guide={qualityResult.brewingGuide} compact={false} />
        </>
      )}
    </div>
  );
};
