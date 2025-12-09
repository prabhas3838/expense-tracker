// src/components/dashboard/Last60IncomeTag.jsx
import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TransactionInfoCard from "../cards/TransactionInfoCard";

/**
 * Last60IncomeTag
 * Props:
 *  - data: { total: number, transactions: array }   // matches backend last60DaysIncome
 *  - onSeeMore: function
 */
const Last60IncomeTag = ({ data = { total: 0, transactions: [] }, onSeeMore }) => {
  const total = Number(data?.total || 0);
  const tx = Array.isArray(data?.transactions) ? data.transactions : [];

  // Show up to 3 recent income items
  const recent = tx.slice(0, 3);

  return (
    <div className="card p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg font-medium">Last 60 Days</h5>
          <p className="text-sm text-gray-500 mt-1">Income</p>
        </div>

        <div className="text-right">
          <div className="text-xl font-bold text-green-600">
            {total.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Total received</div>
        </div>
      </div>

      {/* Recent incomes */}
      <div className="mt-4 space-y-3">
        {recent.length === 0 ? (
          <div className="text-sm text-gray-500">No income in the last 60 days.</div>
        ) : (
          recent.map((item) => (
            <TransactionInfoCard
              key={item._id || `${item.date}-${item.amount}`}
              title={item.source || item.category || "Income"}
              icon={item.icon || null}
              date={moment(item.date || item.createdAt).format("Do MMM YYYY")}
              amount={Number(item.amount || 0)}
              type="income"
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

export default Last60IncomeTag;
