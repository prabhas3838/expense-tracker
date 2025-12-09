const Income = require("../models/income");
const Expense = require("../models/Expense");

exports.getdashboarddata = async function (req, res) {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const userId = req.user._id;
    const now = new Date();

    // 1) ALL incomes & expenses for totals (no Promise.all)
    const allIncomes = await Income.find({ userId: userId });
    const allExpenses = await Expense.find({ userId: userId });

    // totalIncome using simple for loop
    let totalIncome = 0;
    for (let i = 0; i < allIncomes.length; i++) {
      const amount = Number(allIncomes[i].amount || 0);
      totalIncome += amount;
    }

    // totalExpenses using simple for loop
    let totalExpenses = 0;
    for (let i = 0; i < allExpenses.length; i++) {
      const amount = Number(allExpenses[i].amount || 0);
      totalExpenses += amount;
    }

    const totalBalance = totalIncome - totalExpenses;

    // 2) Last 30 days expenses
    const expenseStartDate = new Date(now);
    expenseStartDate.setDate(now.getDate() - 30);

    const last30DaysExpenseTransactions = await Expense.find({
      userId: userId,
      createdAt: { $gte: expenseStartDate },
    }).sort({ date: -1 });

    let expensesLast30Days = 0;
    for (let i = 0; i < last30DaysExpenseTransactions.length; i++) {
      const amount = Number(last30DaysExpenseTransactions[i].amount || 0);
      expensesLast30Days += amount;
    }

    // 3) Last 60 days income
    const incomeStartDate = new Date(now);
    incomeStartDate.setDate(now.getDate() - 60);

    const last60DaysIncomeTransactions = await Income.find({
      userId: userId,
      createdAt: { $gte: incomeStartDate },
    }).sort({ date: -1 });

    let incomeLast60Days = 0;
    for (let i = 0; i < last60DaysIncomeTransactions.length; i++) {
      const amount = Number(last60DaysIncomeTransactions[i].amount || 0);
      incomeLast60Days += amount;
    }

    // 4) Last 5 mixed transactions (no Promise.all, no map, no spread)
    const lastIncomeDocs = await Income.find({ userId: userId })
      .sort({ date: -1 })
      .limit(5)
      .lean();

    const lastExpenseDocs = await Expense.find({ userId: userId })
      .sort({ date: -1 })
      .limit(5)
      .lean();

    // Add "type" manually
    const incomeData = [];
    for (let i = 0; i < lastIncomeDocs.length; i++) {
      const doc = lastIncomeDocs[i];
      const newObj = {};

      // copy properties
      for (const key in doc) {
        if (Object.prototype.hasOwnProperty.call(doc, key)) {
          newObj[key] = doc[key];
        }
      }
      newObj.type = "income";
      incomeData.push(newObj);
    }

    const expenseData = [];
    for (let i = 0; i < lastExpenseDocs.length; i++) {
      const doc = lastExpenseDocs[i];
      const newObj = {};

      // copy properties
      for (const key in doc) {
        if (Object.prototype.hasOwnProperty.call(doc, key)) {
          newObj[key] = doc[key];
        }
      }
      newObj.type = "expense";
      expenseData.push(newObj);
    }

    // Merge arrays (no spread)
    const allTransactions = incomeData.concat(expenseData);

    // Sort by date desc
    allTransactions.sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });

    // Take first 5
    const lastTransactions = allTransactions.slice(0, 5);

    // 5) Response
    return res.status(200).json({
      payload:{
      totalBalance: totalBalance || 0,
      totalIncome: totalIncome || 0,
      totalExpenses: totalExpenses || 0,

      last30DaysExpenses: {
        total: expensesLast30Days || 0,
        transactions: last30DaysExpenseTransactions,
      },

      last60DaysIncome: {
        total: incomeLast60Days || 0,
        transactions: last60DaysIncomeTransactions,
      },

      recentTransactions: lastTransactions,
    }});
  } catch (error) {
    console.error("Dashboard error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};
