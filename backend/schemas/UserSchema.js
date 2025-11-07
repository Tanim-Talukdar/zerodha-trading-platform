const { Schema } = require("mongoose");

const UserSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
    }
})

module.exports = {UserSchema};