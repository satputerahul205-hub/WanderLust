const mongoose = require("mongoose");
 const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email : {
        type : String,
        require: true,
        unique: true 
    } 
});
userSchema.plugin(passportLocalMongoose); // create hashing salting hash password automaticaly

module.exports = mongoose.model('User', userSchema);