import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", users: 450 },
  { month: "Feb", users: 580 },
  { month: "Mar", users: 720 },
  { month: "Apr", users: 890 },
  { month: "May", users: 1050 },
  { month: "Jun", users: 1240 },
];

function UserGrowthChart() {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 h-full">
      <h2 className="text-2xl font-bold text-white mb-6">
        User Growth
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="month"
            stroke="#94a3b8"
          />

          <YAxis
            stroke="#94a3b8"
          />

          <Tooltip />

          <Bar
            dataKey="users"
            fill="#3b82f6"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default UserGrowthChart;