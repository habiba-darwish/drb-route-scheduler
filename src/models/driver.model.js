const mongoose = require('mongoose');
const { boolean } = require('webidl-conversions');
const Schema = mongoose.Schema;

const driverSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    licenseType: {
        type: String,
        required: true,
        trim: true
    },
    availability: {
        type: Boolean,
        default: true,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
})
module.exports = mongoose.model('Driver', driverSchema);

