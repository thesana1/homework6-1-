const { Router } = require('express')
const {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
} = require('../controllers/movie.controller')
const { validateMovieBody, validateDirectorExists, validateObjectId } = require('../middleware/validate')

const router = Router()

router.get('/', getAllMovies)
router.get('/:id', validateObjectId('id'), getMovieById)
router.post('/', validateMovieBody, validateDirectorExists, createMovie)
router.put('/:id', validateObjectId('id'), validateMovieBody, updateMovie)
router.delete('/:id', validateObjectId('id'), deleteMovie)

module.exports = router
