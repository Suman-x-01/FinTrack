export default function BudgetProgressBar({ spent, budget }) {
  const percentage = Math.min((spent / budget) * 100, 100);

  const getProgressColor = () => {
    if (percentage >= 100) return "#ef4444"; // Red
    if (percentage >= 80) return "#f59e0b"; // Orange
    if (percentage >= 60) return "#eab308"; // Yellow
    return "#10b981"; // Green
  };

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: getProgressColor(),
          }}
        >
          <span className="progress-text">{percentage.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
}
