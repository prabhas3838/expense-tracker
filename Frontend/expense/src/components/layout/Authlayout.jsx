// src/components/layout/AuthLayout.jsx
import React from "react";
import Card2 from "../../assets/images/Card2.png";
import { LuTrendingUpDown } from "react-icons/lu";

const StatsInfoCard = ({ icon, label, value, color }) => {
  return (
    <div
      className={`p-4 rounded-2xl shadow-lg text-white ${color} flex items-center gap-3`}
    >
      <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full drop-shadow">
        {icon && React.cloneElement(icon, { className: "w-5 h-5 text-white" })}
      </div>

      <div>
        <h6 className="text-xs font-medium text-white/80">{label}</h6>
        <span className="text-lg font-semibold">{value}</span>
      </div>
    </div>
  );
};

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-white">
      {/* LEFT SIDE */}
      <div className="w-full md:w-[60vw] px-6 md:px-12 pt-8 pb-10 flex flex-col">
        <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
          EXPENSE TRACKER
        </h2>

        <div className="flex-1 mt-6">{children}</div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden md:flex w-[40vw] h-screen bg-gradient-to-br from-violet-50 via-violet-100 to-fuchsia-100 relative overflow-hidden items-center justify-center">
        {/* Background blobs */}
        <div className="absolute -top-10 -left-10 w-48 h-48 rounded-3xl bg-violet-500/60 blur-2xl" />
        <div className="absolute top-24 right-0 w-52 h-52 rounded-[2rem] border-4 border-fuchsia-400/70" />

        <div className="relative z-20 w-full px-8 space-y-6">
          <StatsInfoCard
            icon={<LuTrendingUpDown />}
            label="Track your income"
            value="₹43,000"
            color="bg-violet-600"
          />

          <div className="flex justify-end">
            <img
              src={Card2}
              alt="Card"
              className="w-64 lg:w-[80%] drop-shadow-2xl object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
