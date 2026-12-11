import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const data = [
  { month: "Jan", revenue: 12000, sales: 8500 },
  { month: "Feb", revenue: 18000, sales: 12000 },
  { month: "Mar", revenue: 15000, sales: 11000 },
  { month: "Apr", revenue: 24000, sales: 17000 },
  { month: "May", revenue: 21000, sales: 16000 },
  { month: "Jun", revenue: 30000, sales: 22000 },
  { month: "Jul", revenue: 27000, sales: 20000 },
  { month: "Aug", revenue: 35000, sales: 26000 },
  { month: "Sep", revenue: 32000, sales: 24000 },
  { month: "Oct", revenue: 42000, sales: 31000 },
  { month: "Nov", revenue: 38000, sales: 29000 },
  { month: "Dec", revenue: 48000, sales: 36000 }
];

function RevenueChart() {
  return (
    <div className="chart-card revenue-card">
      <div className="chart-heading">
        <div>
          <h3>Revenue & Sales Trend</h3>
          <p>Monthly performance overview</p>
        </div>

        <span className="chart-period">2026</span>
      </div>

      <div className="chart-legend">
        <span><i className="legend-dot revenue-dot"></i> Revenue</span>
        <span><i className="legend-dot sales-dot"></i> Sales</span>
      </div>

      <div className="line-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e9edf5" />

            <XAxis
              dataKey="month"
              tick={{ fill: "#8992a5", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#8992a5", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value / 1000}k`}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#635bff"
              strokeWidth={3}
              dot={{ r: 4, fill: "#635bff" }}
              activeDot={{ r: 7 }}
            />

            <Line
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#16b8a6"
              strokeWidth={3}
              dot={{ r: 4, fill: "#16b8a6" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;