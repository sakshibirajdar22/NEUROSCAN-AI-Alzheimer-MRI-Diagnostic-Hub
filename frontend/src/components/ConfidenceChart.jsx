import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function ConfidenceChart({ scores }) {
  // Map scores data and sort by value desc for professional clinical sorting
  const data = Object.keys(scores).map((key) => ({
    name: key,
    value: scores[key]
  }));

  return (
    <div className="card">
      <div className="card-title">
        <svg style={{ width: 18, height: 18, color: "var(--accent-cyan)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <span>Model Activation Probability Indices</span>
      </div>

      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            {/* Custom SVG Gradient definitions for high-end glowing bar effect */}
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity={0.8} />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity={0.15} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            
            <XAxis 
              dataKey="name" 
              tick={{ fill: "var(--text-secondary)", fontSize: 10, fontFamily: "var(--font-mono)" }}
              axisLine={{ stroke: "var(--card-border)" }}
              tickLine={false}
            />
            
            <YAxis 
              tick={{ fill: "var(--text-secondary)", fontSize: 10, fontFamily: "var(--font-mono)" }}
              axisLine={{ stroke: "var(--card-border)" }}
              tickLine={false}
              domain={[0, 100]}
            />
            
            <Tooltip 
              cursor={{ fill: "rgba(6, 182, 212, 0.05)", stroke: "var(--card-border)" }}
              contentStyle={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--card-border)",
                borderRadius: "8px",
                padding: "8px 12px"
              }}
              labelStyle={{
                color: "var(--text-primary)",
                fontFamily: "var(--font-header)",
                fontWeight: "600",
                fontSize: 12,
                marginBottom: 4
              }}
              itemStyle={{
                color: "var(--accent-cyan)",
                fontFamily: "var(--font-mono)",
                fontSize: 11
              }}
              formatter={(value) => [`${value}%`, "Activation Score"]}
            />
            
            <Bar 
              dataKey="value" 
              fill="url(#barGradient)" 
              radius={[6, 6, 0, 0]}
              maxBarSize={45}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 12, fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-cyan)" }}></span>
          <span>CYAN: ATTENTION PEAK</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-purple)" }}></span>
          <span>PURPLE: ACCUMULATED BIAS</span>
        </div>
      </div>
    </div>
  );
}

export default ConfidenceChart;