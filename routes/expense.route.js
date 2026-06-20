const express = require('express')
const app = express.Router()
const { validateExpense, validateId } = require('../middleware/validate')
const {getAllExpenses, getExpenseById, createExpense, updateExpense, deleteExpense} = require('../controllers/expense.controller')


app.get('/', getAllExpenses)

app.get('/:id',validateId, getExpenseById)

app.post('/', validateExpense, createExpense)


app.put('/:id', validateId, updateExpense)

app.delete('/:id',validateId, deleteExpense)

module.exports = app
