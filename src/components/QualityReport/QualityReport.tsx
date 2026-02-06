import type { QualityEvaluationResult } from '@/types';

interface QualityReportProps {
  qualityResult: QualityEvaluationResult;
  showDetails?: boolean;
}

export const QualityReport: React.FC<QualityReportProps> = ({
  qualityResult,
  showDetails = false,
}) => {
  const { overallScore, appearance, aroma, taste, grade, suggestions } = qualityResult;

  const getScoreColor = (score: number): string => {
    if (score >= 90) return '#52c41a';
    if (score >= 80) return '#1890ff';
    if (score >= 70) return '#faad14';
    return '#ff4d4f';
  };

  return (
    <div className="quality-report">
      <h3 className="report-title">品质评测</h3>

      <div className="overall-score">
        <div className="score-circle">
          <div className="score-value">{overallScore}</div>
          <div className="score-label">综合评分</div>
        </div>
        <div className="grade-badge">{grade}</div>
      </div>

      <div className="score-details">
        <div className="score-item">
          <span className="score-label">外观</span>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{
                width: `${appearance.score}%`,
                backgroundColor: getScoreColor(appearance.score),
              }}
            />
          </div>
          <span className="score-number">{appearance.score}</span>
        </div>

        <div className="score-item">
          <span className="score-label">香气</span>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{
                width: `${aroma.score}%`,
                backgroundColor: getScoreColor(aroma.score),
              }}
            />
          </div>
          <span className="score-number">{aroma.score}</span>
        </div>

        <div className="score-item">
          <span className="score-label">口感</span>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{
                width: `${taste.score}%`,
                backgroundColor: getScoreColor(taste.score),
              }}
            />
          </div>
          <span className="score-number">{taste.score}</span>
        </div>
      </div>

      {showDetails && (
        <div className="detailed-info">
          <div className="detail-section">
            <h4>外观描述</h4>
            <p>{appearance.description}</p>
            {appearance.features.length > 0 && (
              <ul>
                {appearance.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="detail-section">
            <h4>香气描述</h4>
            <p>{aroma.description}</p>
            {aroma.notes.length > 0 && (
              <ul>
                {aroma.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="detail-section">
            <h4>口感描述</h4>
            <p>{taste.description}</p>
            {taste.characteristics.length > 0 && (
              <ul>
                {taste.characteristics.map((char, index) => (
                  <li key={index}>{char}</li>
                ))}
              </ul>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="detail-section suggestions">
              <h4>改进建议</h4>
              <ul>
                {suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
