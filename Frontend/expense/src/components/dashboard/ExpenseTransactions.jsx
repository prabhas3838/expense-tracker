// src/components/dashboard/ExpenseTransactions.jsx
import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TransactionInfoCard from "../cards/TransactionInfoCard";

/**
 * ExpenseTransactions
 * Props:
 *  - transactions: array of transaction objects (expected fields: _id, category, date, amount, type, icon)
 *  - onSeeMore: function to navigate to full expense list
 */
const ExpenseTransactions = ({ transactions = [], onSeeMore }) => {
  // Ensure we only show expense-type transactions (defensive)
  const expenseTx = Array.isArray(transactions)
    ? transactions.filter((t) => t && (t.type === "expense" || (!t.type && t.category)))
    : [];

  return (
    <div className="card p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-medium">Recent Expenses</h5>

        <button
          onClick={() => onSeeMore && onSeeMore()}
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition"
        >
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      {/* List */}
      <div className="mt-4 space-y-2">
        {expenseTx.length === 0 ? (
          <div className="text-sm text-gray-500 py-6 text-center">
            No recent expenses found.
          </div>
        ) : (
          expenseTx.slice(0, 5).map((item) => (
            <TransactionInfoCard
              key={item._id || `${item.date}-${item.amount}`}
              title={item.category || item.source || "Expense"}
              icon={item.icon || null}
              date={moment(item.date || item.createdAt).format("Do MMM YYYY")}
              amount={Number(item.amount || 0)}
              type="expense"
              hideDeleteBtn={true}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ExpenseTransactions;
