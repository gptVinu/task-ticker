const mongoose = require("mongoose");
const Schema  = mongoose.Schema;

const taskSchema = new Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String
    },
    status : {
        type : String,
        enum : ['pending', 'in-progress', 'completed'],
        default : 'pending'
    },
    completed : {
        type : Boolean,
        default : false
    },
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
}, {timestamps : true});

module.exports = mongoose.model('Tasks',taskSchema);