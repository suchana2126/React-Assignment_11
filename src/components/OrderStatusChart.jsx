import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";

const data = [
  { name: "Completed", value: 450, color: "#16b8a6" },
  { name: "Processing", value: 250, color: "#635bff" },
  { name: "Pending", value: 180, color: "#f5a623" },
  { name: "Cancelled", value: 80, color: "#f06565" }
];

function OrderStatusChart() {
  return (
    <div className="chart-card status-card">
      <div className="chart-heading">
        <div>
          <h3>Order Status</h3>
          <p>Distribution of all orders</p>
        </div>

        <span className="chart-menu">•••</span>
      </div>

      <div className="pie-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={9}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="status-summary">
        {data.map((item) => (
          <div className="status-summary-item" key={item.name}>
            <span
              className="status-indicator"
              style={{ backgroundColor: item.color }}
            ></span>
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderStatusChart;