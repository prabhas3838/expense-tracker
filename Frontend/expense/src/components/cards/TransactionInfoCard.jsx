// TransactionInfoCard.jsx

import React from 'react';
// Assuming you will pass a React Icon component (e.g., <LuBriefcase />) via the 'icon' prop

/**
 * A reusable component to display a single transaction item in a list.
 * * @param {object} props
 * @param {string} props.title - The name of the transaction (category or source).
 * @param {React.ReactElement} props.icon - The icon component for the transaction type/category.
 * @param {string} props.date - The formatted date string (e.g., "1st Jan 2025").
 * @param {number} props.amount - The monetary value of the transaction.
 * @param {'income' | 'expense'} props.type - The type of transaction.
 * @param {boolean} props.hideDeleteBtn - Flag to hide the delete button (true for dashboard view).
 * @param {function} [props.onDelete] - Function to handle transaction deletion (optional).
 */
const TransactionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete
}) => {
  // Determine color based on transaction type
  const isExpense = type === 'expense';
  
  // Text color for amount
  const amountTextColor = isExpense ? 'text-red-600' : 'text-green-600';
  
  // Icon background color (so the icon stands out)
  const iconBgColor = isExpense ? 'bg-red-50' : 'bg-green-50';

  return (
    // Outer container for the transaction item
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
      
      {/* Left Side: Icon, Title, and Date */}
      <div className="flex items-center gap-3">
        
        {/* Icon Container */}
        <div className={`p-2 rounded-lg ${iconBgColor} text-lg`}>
          {/* We ensure the icon prop is rendered */}
          {icon ? React.cloneElement(icon) : null}
        </div>
        
        {/* Title and Date */}
        <div className="flex flex-col">
          <p className="text-sm font-medium text-gray-800 truncate max-w-[150px] sm:max-w-none">
            {title}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {date}
          </p>
        </div>
      </div>
      
      {/* Right Side: Amount and Action Button */}
      <div className="flex items-center gap-3">
        
        {/* Amount */}
        <p className={`text-sm font-semibold ${amountTextColor}`}>
          {/* Display amount with appropriate sign */}
          {isExpense ? '-' : '+'}
          ${amount.toFixed(2)}
        </p>
        
        {/* Delete Button (Conditional Rendering) */}
        {!hideDeleteBtn && onDelete && (
          <button 
            onClick={onDelete}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            aria-label="Delete transaction"
          >
            {/* Example Delete Icon (assuming you import one like LuTrash2) */}
            {/* <LuTrash2 size={16} /> */} 
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionInfoCard;