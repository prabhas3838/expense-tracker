const User = require("../models/user");
const Income = require("../models/income");

// POST /api/income
exports.addincome = async (req, res) => {
  try {
    // Get userId either from auth middleware or body as fallback
    const userId = req.user ? req.user._id : req.body.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const { icon, source, amount, date } = req.body;

    if (!source || amount == null) {
      return res
        .status(400)
        .json({ message: "Source and amount are required" });
    }

    const income = await Income.create({
      userId,
      icon,
      source,
      amount,
      date, // if not provided, your schema will use default Date.now
    });

    return res.status(201).json({
      message: "Income added successfully",
      income,
    });
  } catch (err) {
    console.error("Error adding income:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/income
exports.getallincome = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : req.query.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const incomes = await Income.find({ userId }).sort({ date: -1 });

    return res.status(200).json({
      message: "Incomes fetched successfully",
      incomes,
    });
  } catch (err) {
    console.error("Error getting incomes:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/income/:id
exports.deleteincome = async (req, res) => {
  try {
    const userId = req.user._id;
    const  id  = req.params.id; 

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    if (!id) {
      return res.status(400).json({ message: "Income ID is required" });
    }

    // Ensure user can only delete their own income
    const deleted = await Income.findOneAndDelete({ _id: id, userId });

    if (!deleted) {
      return res
        .status(404)
        .json({ message: "Income not found or not authorized" });
    }

    return res.status(200).json({ message: "Income deleted successfully" });
  } catch (err) {
    console.error("Error deleting income:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/income/download (CSV "excel" download)
exports.downloadincomeexcel = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : req.query.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const incomes = await Income.find({ userId }).sort({ date: 1 });

    // Build CSV manually (Excel can open CSV)
    let csv = "Source,Amount,Date,Icon\n";

    incomes.forEach((inc) => {
      const dateStr = inc.date
        ? new Date(inc.date).toISOString().split("T")[0]
        : "";
      const safeSource = (inc.source || "").replace(/,/g, " "); // avoid breaking CSV
      const safeIcon = (inc.icon || "").replace(/,/g, " ");
      csv += `${safeSource},${inc.amount},${dateStr},${safeIcon}\n`;
    });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=income.csv");
    return res.status(200).send(csv);
  } catch (err) {
    console.error("Error downloading income CSV:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
