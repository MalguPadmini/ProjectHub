export default function StatCard({ label, value, change, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{Icon && <Icon size={18} />}</div>
      <div className="stat-meta"><span>{label}</span><strong>{value}</strong></div>
      {change && <span className="change">{change}</span>}
    </div>
  );
}