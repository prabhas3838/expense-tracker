// CustomBarChart.jsx
import React from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'

function CustomTooltip({ active, payload, label, formatter }) {
  if (!active || !payload || !payload.length) return null
  const value = payload[0].value
  return (
    <div style={{
      background: 'white',
      padding: 10,
      borderRadius: 6,
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      fontSize: 13,
    }}>
      <div style={{ fontWeight: 600 }}>{label}</div>
      <div style={{ marginTop: 4 }}>{formatter ? formatter(value) : value}</div>
    </div>
  )
}

export default function CustomBarChart({
  data = [],
  height = 300,
  colors = ['#FF8042', '#FFB86B', '#FFA07A', '#FF6F61'],
  showGrid = false,
  valueFormatter = (v) => v,
}) {
  return (
    <div style={{ background: 'white', marginTop: 24, padding: 16, borderRadius: 8 }}>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
          
          <CartesianGrid stroke={showGrid ? '#f0f0f0' : 'none'} vertical={false} />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#555' }}
            axisLine={false}
            tickLine={false}
            padding={{ left: 10, right: 10 }}
          />

          {/* FIX #1: Scale Y-axis based on data */}
          <YAxis
            tick={{ fontSize: 12, fill: '#555' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={valueFormatter}
            width={60}
            domain={[0, 'dataMax']}   // << FIXED
          />

          <Tooltip content={<CustomTooltip formatter={valueFormatter} />} />

          {/* FIX #2: Ensure small bars are visible */}
          <Bar dataKey="amount" radius={[10, 10, 0, 0]} minPointSize={4}>  {/* << FIXED */}
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={colors[idx % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
