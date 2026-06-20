const mongoose = require('mongoose');


// User schema definition
const userSchema = new mongoose.Schema({
  username: {
    type: String, 
    required: [true, 'Please add a username'],
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: [true, 'Email already exists'],
  },
  password : {
    type : String,
    required: [true, 'Please add a password'],
  }
  },
  {
    timestamps: true,
  });

// Create User model
const User = mongoose.model('User', userSchema);
// Export the User model
module.exports = User;