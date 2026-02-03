const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : String ,
    email  : String,
    age : Number ,

})

const Usermodel = mongoose.model("users", userSchema); 
module.exports = Usermodel