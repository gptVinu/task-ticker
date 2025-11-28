const mongoose = require('mongoose');

async function connectDB(uri) {
    try{
        await mongoose.connect(uri);
        console.log("MongoDB Connected.");
    } catch (err){
        console.log("MongoDB Connection Error !!!");
        process.exit(1); //terminate the process
    }
}

module.exports = connectDB;