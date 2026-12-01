
export default function MetricCard({
  label,
  value,
  unit,
  description,
  icon: Icon,
  color = "blue",
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <div className={`metric-icon ${color}`}>
          <Icon size={18} />
        </div>
      </div>

      <div className="metric-value">
        {value}
        <span>{unit}</span>
      </div>

      <p className="metric-description">{description}</p>
    </div>
  );
}
