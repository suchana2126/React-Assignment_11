import {
  TrendingUp,
  TrendingDown
} from "lucide-react";

function StatCard({ title, value, change, icon: Icon, color, positive, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={23} />
        </div>

        <span className={positive ? "stat-change positive" : "stat-change negative"}>
          {positive ? (
            <TrendingUp size={15} />
          ) : (
            <TrendingDown size={15} />
          )}
          {change}
        </span>
      </div>

      <p className="stat-title">{title}</p>

      <h2 className="stat-value">{value}</h2>

      <p className="stat-subtitle">
        {subtitle || "Compared to last month"}
      </p>
    </div>
  );
}

export default StatCard;