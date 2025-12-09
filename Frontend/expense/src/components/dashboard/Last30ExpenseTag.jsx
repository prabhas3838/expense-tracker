// src/components/dashboard/Last30ExpensesTag.jsx
import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TransactionInfoCard from "../cards/TransactionInfoCard";

/**
 * Last30ExpensesTag
 * Props:
 *  - data: { total: number, transactions: array }   // matches your backend shape last30DaysExpenses
 *  - onSeeMore: function                              // callback when user clicks "See All"
 */
const Last30ExpensesTag = ({ data = { total: 0, transactions: [] }, onSeeMore }) => {
  const total = Number(data?.total || 0);
  const tx = Array.isArray(data?.transactions) ? data.transactions : [];

  // Show up to 3 recent expense items in the tag
  const recent = tx.slice(0, 3);

  return (
    <div className="card p-4">
      {/* Header with total */}
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg font-medium">Last 30 Days</h5>
          <p className="text-sm text-gray-500 mt-1">Expenses</p>
        </div>

        <div className="text-right">
          <div className="text-xl font-bold text-red-600">
            {/* keep formatting simple, you can replace with addThousandsSeparator if needed */}
            {total < 0 ? `-${Math.abs(total).toLocaleString()}` : total.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Total spent</div>
        </div>
      </div>

      {/* Recent items */}
      <div className="mt-4 space-y-3">
        {recent.length === 0 ? (
          <div className="text-sm text-gray-500">No expenses in the last 30 days.</div>
        ) : (
          recent.map((item) => (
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

      {/* Footer CTA */}
      <div className="mt-4 border-t pt-3 flex items-center justify-end">
        <button
          onClick={() => onSeeMore && onSeeMore()}
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition"
        >
          See All <LuArrowRight className="text-base" />
        </button>
      </div>
    </div>
  );
};

export default Last30ExpensesTag;
