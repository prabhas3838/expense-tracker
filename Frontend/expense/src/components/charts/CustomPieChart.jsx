// src/components/CustomPieChart.jsx

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

/**
 * A custom pie chart component to visualize financial overview.
 * @param {object} props
 * @param {Array<object>} props.data - Data for the pie chart, e.g., [{ name: "Total Balance", amount: 1000 }]
 * @param {string} props.label - The main label for the center of the pie chart.
 * @param {string} props.totalAmount - The total amount to display in the center.
 * @param {Array<string>} props.colors - An array of HEX color strings for the pie slices.
 * @param {boolean} [props.showTextAnchor=false] - Optional prop to show text anchor for labels (not directly used for center text, but for slice labels if added).
 */
const CustomPieChart = ({ data, label, totalAmount, colors }) => {

  // We need to ensure the data is suitable for a pie chart.
  // The 'amount' property must be a valid number.
  // Also, a pie chart usually visualizes parts of a whole, so including "Total Balance" 
  // as a slice alongside "Total Income" and "Total Expenses" might be visually
  // misleading if "Total Balance" isn't a *part* of a larger whole in this specific context.
  // A common approach is to show Income and Expenses, and Balance as a separate metric.
  // For this component, I'll assume you want to visualize all three as slices.
  
  // Filter out any data items with zero or negative amounts that might cause issues for pie slices
  const filteredData = data.filter(item => item.amount > 0);

  // Custom label for the center of the pie chart
  const renderCustomLabel = ({ cx, cy }) => (
    <g>
      <text x={cx} y={cy - 10} textAnchor="middle" dominantBaseline="central" className="text-gray-500 text-sm">
        {label}
      </text>
      <text x={cx} y={cy + 15} textAnchor="middle" dominantBaseline="central" className="text-gray-900 font-bold text-2xl">
        {totalAmount}
      </text>
    </g>
  );

  return (
    <div className="w-full h-80 mt-6"> {/* Added a fixed height for the container */}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={filteredData}
            cx="50%" // Center X position
            cy="50%" // Center Y position
            innerRadius={60} // Inner radius of the pie (for donut effect)
            outerRadius={80} // Outer radius of the pie
            fill="#8884d8"
            paddingAngle={5} // Space between slices
            dataKey="amount" // The key in your data that represents the value
            nameKey="name"  // The key in your data that represents the name for legend/tooltip
          >
            {/* Map colors to slices */}
            {filteredData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>

          {/* Tooltip to show details on hover */}
          <Tooltip 
            formatter={(value) => `$${parseFloat(value).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`}
          />
          
          {/* Legend to identify slices */}
          <Legend />

          {/* Render the custom label for the center of the pie */}
          {filteredData.length > 0 && renderCustomLabel({ cx: '50%', cy: '50%' })}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomPieChart;