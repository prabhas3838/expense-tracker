const Expense = require("../models/Expense");

// POST /api/expense
exports.addexpense = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const userId = req.user._id;
    const { icon, category, amount, date } = req.body;

    if (!category || amount == null) {
      return res
        .status(400)
        .json({ message: "Category and amount are required" });
    }

    const expense = await Expense.create({
      userId,
      icon,
      category,
      amount,
      date
    });

    res.status(201).json({
      message: "Expense added successfully",
      expense
    });

  } catch (err) {
    console.error("Error adding expense:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// GET /api/expense
exports.getallexpense = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const userId = req.user._id;

    const expenses = await Expense.find({ userId }).sort({ date: -1 });

    res.status(200).json({
      message: "Expenses fetched successfully",
      expenses
    });

  } catch (err) {
    console.error("Error getting expenses:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// DELETE /api/expense/:id
exports.deleteexpense = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const userId = req.user._id;
    const  id  = req.params.id;

    const deleted = await Expense.findOneAndDelete({
      _id: id,
      userId
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Expense not found or not authorized"
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully"
    });

  } catch (err) {
    console.error("Error deleting expense:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// GET /api/expense/download
exports.downloadexpenseexcel = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const userId = req.user._id;

    const expenses = await Expense.find({ userId }).sort({ date: 1 });

    let csv = "Category,Amount,Date,Icon\n";

    expenses.forEach((exp) => {
      const dateStr = exp.date
        ? new Date(exp.date).toISOString().split("T")[0]
        : "";
      const safeCategory = (exp.category || "").replace(/,/g, " ");
      const safeIcon = (exp.icon || "").replace(/,/g, " ");

      csv += `${safeCategory},${exp.amount},${dateStr},${safeIcon}\n`;
    });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=expense.csv"
    );

    res.status(200).send(csv);

  } catch (err) {
    console.error("Error downloading expense CSV:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
