"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const trendData = [
  { day: "12 Aug", views: 8200, inquiries: 4100 },
  { day: "14 Aug", views: 11500, inquiries: 6200 },
  { day: "16 Aug", views: 14521, inquiries: 9100 },
  { day: "18 Aug", views: 11800, inquiries: 5400 },
];

export function DashboardCharts({ publishRate }: { publishRate: number }) {
  const gaugeData = [
    { name: "Done", value: publishRate },
    { name: "Remaining", value: Math.max(0, 100 - publishRate) },
  ];

  return (
    <div className="grid md:grid-cols-12 gap-5">
      <div className="md:col-span-8 rounded-2xl bg-white border border-slate-200 p-5">
        <h2 className="font-semibold mb-4">Catalog Analytics</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="views"
                stroke="#E87532"
                strokeWidth={2.5}
              />
              <Line
                type="monotone"
                dataKey="inquiries"
                stroke="#FDBA74"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="md:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col items-center justify-center">
        <h2 className="font-semibold mb-2">Publish Target</h2>
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={gaugeData}
                dataKey="value"
                startAngle={180}
                endAngle={0}
                innerRadius={55}
                outerRadius={78}
                paddingAngle={2}
              >
                <Cell fill="#E87532" />
                <Cell fill="#FFEDD5" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="text-2xl font-bold -mt-6">{publishRate}%</p>
      </div>
    </div>
  );
}
