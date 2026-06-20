const mongoose = require('mongoose')

const ExpenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Expense name is required']
    },
    amount: {
        type: Number,
        required: [true, 'Expense quantity is required'],
        default: 0
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
    }
}, { timestamps: true })



const Expense = mongoose.model('Expense', ExpenseSchema)
module.exports = Expense
