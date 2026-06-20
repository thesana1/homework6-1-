const { Router } = require('express')
const {
    getAllDirectors,
    getDirectorById,
    createDirector,
    updateDirector,
    deleteDirector
} = require('../controllers/director.controller')
const { validateDirectorBody, validateObjectId } = require('../middleware/validate')

const router = Router()

router.get('/', getAllDirectors)
router.get('/:id', validateObjectId('id'), getDirectorById)
router.post('/', validateDirectorBody, createDirector)
router.put('/:id', validateObjectId('id'), validateDirectorBody, updateDirector)
router.delete('/:id', validateObjectId('id'), deleteDirector)

module.exports = router
