import type { BrewingGuide as BrewingGuideType } from '@/types';

interface BrewingGuideProps {
  guide: BrewingGuideType;
  compact?: boolean;
}

export const BrewingGuide: React.FC<BrewingGuideProps> = ({ guide, compact = false }) => {
  const { temperature, time, ratio, steps, tips, tools } = guide;

  return (
    <div className={`brewing-guide ${compact ? 'compact' : ''}`}>
      <h3 className="guide-title">冲泡建议</h3>

      <div className="guide-parameters">
        <div className="parameter">
          <span className="parameter-label">水温</span>
          <span className="parameter-value">{temperature}°C</span>
        </div>

        <div className="parameter">
          <span className="parameter-label">时间</span>
          <span className="parameter-value">
            {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
          </span>
        </div>

        <div className="parameter">
          <span className="parameter-label">茶水比</span>
          <span className="parameter-value">{ratio}</span>
        </div>
      </div>

      {!compact && (
        <>
          <div className="guide-section">
            <h4>冲泡步骤</h4>
            <div className="steps">
              {steps.map((step) => (
                <div key={step.order} className="step">
                  <div className="step-number">{step.order}</div>
                  <div className="step-content">
                    <p>{step.description}</p>
                    {step.duration && <span className="step-duration">{step.duration}秒</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="guide-section">
            <h4>注意事项</h4>
            <ul className="tips-list">
              {tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="guide-section">
            <h4>推荐工具</h4>
            <div className="tools-list">
              {tools.map((tool, index) => (
                <span key={index} className="tool-tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
