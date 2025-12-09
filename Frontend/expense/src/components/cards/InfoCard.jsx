// InfoCard.jsx

import React from 'react';
// Assuming the icon props passed to InfoCard are React-Icon components like LuLayoutDashboard, etc.

/**
 * A reusable card component for displaying key dashboard metrics.
 * * @param {object} props
 * @param {React.ReactElement} props.icon - The icon component to display (e.g., <LuLayoutDashboard />)
 * @param {string} props.label - The title of the metric (e.g., "Total Balance")
 * @param {string | number} props.value - The numerical value of the metric (e.g., "1,234.56")
 * @param {string} props.color - A Tailwind CSS class for the background color (e.g., "bg-primary" or "bg-blue-500")
 */
const InfoCard = ({ icon, label, value, color }) => {
  // Define base color classes and ensure a fallback
  const bgColorClass = color || "bg-gray-200";
  const iconBgClass = `${bgColorClass} text-white`; // Assuming you want a white icon on the colored background

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      
      {/* 1. Icon and Color Box */}
      <div className={`p-3 rounded-full ${iconBgClass}`}>
        {/* React Icons passed as prop */}
        {React.cloneElement(icon, { size: 24 })} 
      </div>

      {/* 2. Label and Value */}
      <div className="flex flex-col items-end">
        
        {/* Value */}
        <p className="text-xl font-bold text-gray-900 truncate">
          {value}
        </p>
        
        {/* Label */}
        <p className="text-sm font-medium text-gray-500 mt-0.5">
          {label}
        </p>

      </div>
    </div>
  );
};

export default InfoCard;