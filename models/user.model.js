const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        minlength: [3 , 'Username must be atleast 3 characters']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        minlength: [11, 'Email must be at least 11 characters']
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: [5, 'Password must be at least 5 characters']
    }
})

const userModel = mongoose.model('user', userSchema);
module.exports = userModel;
