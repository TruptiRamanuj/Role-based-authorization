const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Minimum 8 characters required"]
    },
    
    role: {
      type: String,
      enum: ["Student", "Instructor", "Admin"],
      default: "Student",
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;