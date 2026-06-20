const mongoose = require('mongoose')
const Director = require('../models/Director')

function validateDirectorBody(req, res, next) {
    const { name } = req.body
    if (!name || !name.trim()) {
        return res.status(400).json({ message: 'Director name is required' })
    }
    next()
}

function validateMovieBody(req, res, next) {
    const { title, year } = req.body
    if (!title || !title.trim()) {
        return res.status(400).json({ message: 'Movie title is required' })
    }
    if (!year || typeof year !== 'number') {
        return res.status(400).json({ message: 'Valid year is required' })
    }
    next()
}

async function validateDirectorExists(req, res, next) {
    const directorId = req.headers['director-id']
    if (!directorId) {
        return res.status(400).json({ message: 'director-id header is required' })
    }
    if (!mongoose.Types.ObjectId.isValid(directorId)) {
        return res.status(400).json({ message: 'Invalid director ID format' })
    }
    const director = await Director.findById(directorId)
    if (!director) {
        return res.status(404).json({ message: 'Director not found' })
    }
    req.directorId = directorId
    next()
}

function validateObjectId(paramName) {
    return (req, res, next) => {
        if (!mongoose.Types.ObjectId.isValid(req.params[paramName])) {
            return res.status(400).json({ message: `Invalid ${paramName}` })
        }
        next()
    }
}

module.exports = { validateDirectorBody, validateMovieBody, validateDirectorExists, validateObjectId }
