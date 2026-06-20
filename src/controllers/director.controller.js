const Director = require('../models/Director')

async function getAllDirectors(req, res, next) {
    try {
        const directors = await Director.find().populate('movies')
        res.status(200).json(directors)
    } catch (err) {
        next(err)
    }
}

async function getDirectorById(req, res, next) {
    try {
        const director = await Director.findById(req.params.id).populate('movies')
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        res.status(200).json(director)
    } catch (err) {
        next(err)
    }
}

async function createDirector(req, res, next) {
    try {
        const director = await Director.create({ name: req.body.name })
        res.status(201).json(director)
    } catch (err) {
        next(err)
    }
}

async function updateDirector(req, res, next) {
    try {
        const director = await Director.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name },
            { new: true, runValidators: true }
        )
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        res.status(200).json(director)
    } catch (err) {
        next(err)
    }
}

async function deleteDirector(req, res, next) {
    try {
        const director = await Director.findByIdAndDelete(req.params.id)
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        await require('../models/Movie').deleteMany({ director: req.params.id })
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}

module.exports = { getAllDirectors, getDirectorById, createDirector, updateDirector, deleteDirector }
