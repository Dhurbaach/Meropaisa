const express = require('express');
const router = express.Router();
const Income = require('../models/incomeModel');
const User = require('../models/userModel');
const { jwtAuthMiddleware } = require('../jwt');
const xlsx = require('xlsx');

// Apply JWT authentication middleware to all routes in this router
router.use(jwtAuthMiddleware);


//post route to add income source
router.post("/add", async (req, res) => {
    const userId = req.user.id;
    try {
        const { icon, amount, source, date } = req.body;
        if (!amount || !source || !date) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const newIncome = new Income({ userId, icon, amount, source, date: new Date(date) });
        await newIncome.save();
        res.status(201).json(newIncome);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

//get route to fetch all income sources of a user
router.get("/allIncome", async (req, res) => {
    const userId = req.user.id;
    try {
        const incomes = await Income.find({ userId }).sort({ date: -1 });
        res.status(200).json(incomes);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

//delete route to delete an income source
router.delete("/delete/:id", async (req, res) => {
    const userId = req.user.id;
    try {
        await Income.findByIdAndDelete(req.params.id);
        res.json({ message: "Income source deleted successfully" });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

//get route to download excel file of all income sources of a user
router.get("/download", async (req, res) => {
    const userId = req.user.id;
    try {
        const incomes = await Income.find({ userId }).sort({ date: -1 });
        const data = incomes.map(item => {
            return {
                Source: item.source,
                Amount: item.amount,
                Date: item.date,
            }
        });
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Income");
        xlsx.writeFile(wb, "income_details.xlsx");
        res.download("income_details.xlsx");
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})
   module.exports = router;

