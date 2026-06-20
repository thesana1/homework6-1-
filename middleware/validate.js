const mongoose = require('mongoose')

function validateExpense(req, res, next) {
    const { title, amount, category } = req.body

    if (!title) {
        return res.status(400).json({ message: 'Title is required' })
    }
    if (!amount) {
        return res.status(400).json({ message: 'Amount is required' })
    }
    if (!category) {
        return res.status(400).json({ message: 'Category is required' })
    }

    next()
}

function validateId(req, res, next) {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid ID' })
    }

    next()
}

module.exports = { validateExpense, validateId }