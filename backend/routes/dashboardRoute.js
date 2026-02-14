const express = require('express');
const router = express.Router();
const { jwtAuthMiddleware } = require('../jwt');
const Income = require('../models/incomeModel');
const Expense = require('../models/expenseModel');
const { isValidObjectId, Types } = require('mongoose');


// Apply JWT authentication middleware to all routes in this router
router.use(jwtAuthMiddleware);

//get route to fetch dashboard data
router.get("/", async (req, res) => {
    try {
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(userId);

        // Calculate date thresholds
        const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

        // Total Income
        const totalIncomeResult = await Income.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, totalIncome: { $sum: "$amount" } } }
        ]);

        const totalIncome = totalIncomeResult[0]?.totalIncome || 0;

        // Total Expense
        const totalExpenseResult = await Expense.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, totalExpense: { $sum: "$amount" } } }
        ]);

        const totalExpense = totalExpenseResult[0]?.totalExpense || 0;

        // All Income Transactions
        const last60DaysIncomeTransactions = await Income.find({
            userId: userObjectId,
            date: { $gte: sixtyDaysAgo }
        }).sort({ date: -1 });

        const totalIncomeLast60Days = last60DaysIncomeTransactions.reduce(
            (sum, txn) => sum + txn.amount, 0
        );

        // All Expense Transactions
        const last30DaysExpenseTransactions = await Expense.find({
            userId: userObjectId,
            date: { $gte: thirtyDaysAgo }
        }).sort({ date: -1 });

        const totalExpenseLast30Days = last30DaysExpenseTransactions.reduce(
            (sum, txn) => sum + txn.amount, 0
        );

        // Recent Transactions (Income + Expense)
        const recentIncome = await Income.find({ userId: userObjectId })
            .sort({ date: -1 })
            .limit(5);

        const recentExpense = await Expense.find({ userId: userObjectId })
            .sort({ date: -1 })
            .limit(5);

        const last5Transactions = [
            ...recentIncome.map(txn => ({
                ...txn.toObject(),
                type: "income"
            })),
            ...recentExpense.map(txn => ({
                ...txn.toObject(),
                type: "expense"
            }))
        ]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        // Final response
        const dashboardResponse = {
            totalBalance: totalIncome - totalExpense,
            totalIncome,
            totalExpense,
            last60DaysIncomeTransactions: {
                total: totalIncomeLast60Days,
                transactions: last60DaysIncomeTransactions
            },
            last30DaysExpenseTransactions: {
                total: totalExpenseLast30Days,
                transactions: last30DaysExpenseTransactions
            },
            recentTransactions: last5Transactions
        };
        
        console.log("Dashboard Response:", JSON.stringify(dashboardResponse, null, 2));
        res.json(dashboardResponse);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;