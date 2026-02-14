const mongoose = require('mongoose');
const expenseSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    icon: {
        type: String,
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,//Example: Food, Transport, Entertainment, etc.
        required: true
    },
    date: { 
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);