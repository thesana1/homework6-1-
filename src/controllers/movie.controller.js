const Movie = require('../models/Movie')
const Director = require('../models/Director')

async function getAllMovies(req, res, next) {
    try {
        const movies = await Movie.find().populate('director', 'name')
        res.status(200).json(movies)
    } catch (err) {
        next(err)
    }
}

async function getMovieById(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id).populate('director', 'name')
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        res.status(200).json(movie)
    } catch (err) {
        next(err)
    }
}

async function createMovie(req, res, next) {
    try {
        const { title, year } = req.body
        const movie = await Movie.create({
            title,
            year,
            director: req.directorId
        })
        const populated = await movie.populate('director', 'name')
        res.status(201).json(populated)
    } catch (err) {
        next(err)
    }
}

async function updateMovie(req, res, next) {
    try {
        const { title, year } = req.body
        const update = {}
        if (title) update.title = title
        if (year) update.year = year

        const movie = await Movie.findByIdAndUpdate(req.params.id, update, {
            new: true,
            runValidators: true
        }).populate('director', 'name')

        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        res.status(200).json(movie)
    } catch (err) {
        next(err)
    }
}

async function deleteMovie(req, res, next) {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id)
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}

module.exports = { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie }
