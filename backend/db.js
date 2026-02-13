// MongoDB connection using Mongoose
const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/expense-tracker';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    
    mongoose.connection.on('disconnected',()=>{
        console.log('Disconnected from MongoDB');
    });
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}


module.exports = connectDB;
