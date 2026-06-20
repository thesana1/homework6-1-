const Expense = require('../models/expense.model')

async function getAllExpenses(req, res) {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1)
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10))
        const skip = (page - 1) * limit

        const [expenses, total] = await Promise.all([
            Expense.find().skip(skip).limit(limit),
            Expense.countDocuments()
        ])

        res.status(200).json({
            data: expenses,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function getExpenseById(req, res) {
    try {
        const { id } = req.params
        const expense = await Expense.findById(id)
        if (!expense) return res.status(404).json({ message: 'Expense not found' })
        res.status(200).json(expense)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function createExpense(req, res) {
    try {
        const expense = await Expense.create(req.body)
        res.status(201).json(expense)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function updateExpense(req, res) {
    try {
        const { id } = req.params
        const expense = await Expense.findByIdAndUpdate(id, req.body, { new: true })
        if (!expense) return res.status(404).json({ message: 'Expense not found' })
        res.status(200).json(expense)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function deleteExpense(req, res) {
    try {
        const { id } = req.params
        const expense = await Expense.findByIdAndDelete(id)
        if (!expense) return res.status(404).json({ message: 'Expense not found' })
        res.status(204).send()
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { getAllExpenses, getExpenseById, createExpense, updateExpense, deleteExpense }