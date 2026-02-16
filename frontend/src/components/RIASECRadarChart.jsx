import React from 'react';
import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

function RIASECRadarChart({ dimensions }) {
  if (!dimensions || !Array.isArray(dimensions) || dimensions.length === 0) {
    return null;
  }

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#475569' : '#e2e8f0';
  const tooltipBg = isDark ? '#1e293b' : '#fff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';

  // Map dimensions to chart data
  const chartData = dimensions.map(dim => ({
    category: dim.code,
    fullName: dim.title,
    value: Math.round(dim.score || 0)
  }));

  // Color mapping for each dimension
  const dimensionColors = {
    R: { fill: '#f97316', stroke: '#ea580c' }, // Orange
    I: { fill: '#3b82f6', stroke: '#2563eb' }, // Blue
    A: { fill: '#a855f7', stroke: '#9333ea' }, // Purple
    S: { fill: '#22c55e', stroke: '#16a34a' }, // Green
    E: { fill: '#ef4444', stroke: '#dc2626' }, // Red
    C: { fill: '#64748b', stroke: '#475569' }  // Slate
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const color = dimensionColors[data.category] || dimensionColors.C;
      return (
        <div
          style={{
            backgroundColor: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: '8px',
            padding: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        >
          <p style={{ margin: 0, fontWeight: 'bold', color: isDark ? '#f1f5f9' : '#1e293b' }}>
            {data.fullName}
          </p>
          <p style={{ margin: '4px 0 0 0', color: color.stroke, fontWeight: '600' }}>
            Score: {data.value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
    >
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6">
        RIASEC Dimensions Overview
      </h3>
      <div style={{ width: '100%', height: '400px', minHeight: '400px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <PolarGrid stroke={gridColor} strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fill: textColor, fontSize: 14, fontWeight: 500 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: textColor, fontSize: 11 }}
              tickCount={5}
            />
            {chartData.map((item, index) => {
              const color = dimensionColors[item.category] || dimensionColors.C;
              return (
                <Radar
                  key={index}
                  name={item.fullName}
                  dataKey="value"
                  stroke={color.stroke}
                  fill={color.fill}
                  fillOpacity={0.6}
                  strokeWidth={2}
                  dot={{ fill: color.stroke, r: 4 }}
                />
              );
            })}
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default RIASECRadarChart;

