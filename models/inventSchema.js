const mongoose = require('mongoose');

const inventSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
    },

    quantity : {
        type : Number,
        default : 0
    },

    price : {
        type : Number,
        required : true
    }
});

const Ivent = mongoose.model('Ivent', inventSchema);

module.exports = Ivent;