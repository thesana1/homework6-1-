const mongoose = require('mongoose')

const DirectorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Director name is required'],
        trim: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

DirectorSchema.virtual('movies', {
    ref: 'Movie',
    localField: '_id',
    foreignField: 'director'
})

module.exports = mongoose.model('Director', DirectorSchema)
