const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoute = require('./routes/authRoute');
const incomeRoute = require('./routes/IncomeRoute');
const expenseRoute = require('./routes/ExpenseRoute');
const dashboardRoute = require('./routes/DashboardRoute');
const connectDB = require('./db');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// middleware to handle CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

connectDB();

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/income", incomeRoute);
app.use("/api/v1/expense", expenseRoute);
app.use("/api/v1/dashboard", dashboardRoute);

//Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname,"uploads")));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
