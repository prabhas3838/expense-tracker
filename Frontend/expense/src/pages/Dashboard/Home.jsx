import React,{useEffect, useState} from 'react'
import Dashboardlayout from '../../components/layout/Dashboardlayout'
import { useUserAuth } from '../../hooks/Useuserauth'
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apipaths';
import {IoMdCard} from "react-icons/io"
import InfoCard from '../../components/cards/InfoCard';
import { addThousandsSeparator } from '../../utils/helper';
import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import RecentTransactions from '../../components/dashboard/RecentTransactions';
import FinanceOverview from '../../components/dashboard/FinanceOverview';
import { Navigate } from 'react-router-dom';
import ExpenseTransactions from '../../components/dashboard/ExpenseTransactions';
import Last30ExpensesTag from '../../components/dashboard/Last30ExpenseTag';
import Last60IncomeTag from '../../components/dashboard/Lat60IncomeTag';







const Home = () => {
  useUserAuth();
  const [dashboardData, setDashboardData] = useState(null);
const [loading, setLoading] = useState(false);

// inside Home component: replace fetchDashboardData with this
const fetchDashboardData = async () => {
  if (loading) return;
  setLoading(true);
  try {
    console.log("calling GET", API_PATHS.DASHBOARD.GET_DATA);
    const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`);
    console.log("raw axios response:", response);

    // Prefer backend style { payload: { ... } }
    const payload = response?.data?.payload ?? response?.payload ?? response?.data ?? response;
    console.log("extracted payload:", payload);

    // log exact totalBalance candidates
    console.log("payload.totalBalance =", payload?.totalBalance);
    console.log("maybe payload.data?.totalBalance =", payload?.data?.totalBalance);
    console.log("maybe response.data.totalBalance =", response?.data?.totalBalance);

    // Ensure stored value is the object with the fields (not wrapper)
    setDashboardData(payload);

    // immediately log dashboardData after setting (will show previous state here; rely on next render)
  } catch (error) {
    console.error("Something went wrong. Please try again.", error);
  } finally {
    setLoading(false);
  }
};

useEffect(()=>{fetchDashboardData()},[])
  console.log("useeffect runned")
  // src/pages/Dashboard/Home.jsx  (only the JSX below — keep the rest of your file)
return (
  <Dashboardlayout activemenu="dashboard">
    <div className="my-5 mx-auto max-w-7xl">
      {/* Top summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <InfoCard
          icon={<IoMdCard />}
          label="Total Balance"
          value={addThousandsSeparator(dashboardData?.totalBalance)}
          color="bg-primary"
        />

        <InfoCard
          icon={<LuWalletMinimal />}
          label="Total income"
          value={addThousandsSeparator(dashboardData?.totalIncome)}
          color="bg-orange-500"
        />

        <InfoCard
          icon={<LuHandCoins />}
          label="Total expense"
          value={addThousandsSeparator(dashboardData?.totalExpenses)}
          color="bg-red-500"
        />
      </div>

      {/* Main area: 3 columns on large screens, stacks on small */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Column 1: Finance overview + Last 30 Days tag */}
        <div className="space-y-6">
          <FinanceOverview
            totalBalance={dashboardData?.totalBalance || 0}
            totalIncome={dashboardData?.totalIncome || 0}
            totalExpense={dashboardData?.totalExpenses || 0}
          />

          <Last30ExpensesTag
            data={dashboardData?.last30DaysExpenses}
            onSeeMore={() => navigate("/expense")}
          />
        </div>

        {/* Column 2: Recent transactions (center column) */}
        <div>
          <RecentTransactions
            transactions={dashboardData?.recentTransactions}
            onSeeMore={() => navigate("/expense")}
          />
        </div>

        {/* Column 3: Recent expense list + Last 60 days income tag */}
        <div className="space-y-6">
          <ExpenseTransactions
            transactions={dashboardData?.last30DaysExpenses?.transactions}
            onSeeMore={() => navigate("/expense")}
          />

          <Last60IncomeTag
            data={dashboardData?.last60DaysIncome}
            onSeeMore={() => navigate("/income")}
          />
        </div>
      </div>
    </div>
  </Dashboardlayout>
);


  
}

export default Home
