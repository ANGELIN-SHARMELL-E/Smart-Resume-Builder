export default function AtsPanel({ result }) {
  const { score, suggestions } = result;
  const color = score >= 80 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="ats-panel">
      <h3>ATS Analysis</h3>
      <div className="ats-score-display">
        <div className="ats-circle" style={{ borderColor: color }}>
          <span style={{ color }}>{score}</span>
          <small>/100</small>
        </div>
      </div>
      {suggestions.length > 0 && (
        <div className="ats-suggestions">
          <h4>Suggestions</h4>
          <ul>
            {suggestions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
