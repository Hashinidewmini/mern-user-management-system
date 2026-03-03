const mongoose = require('mongoose'); // Import the Mongoose library for MongoDB interaction
const Schema = mongoose.Schema; // Get the Schema constructor from Mongoose

const userSchema = new Schema({ // Define a schema for the User model
    id: Number,
    name: String,
});

const User = mongoose.model('User', userSchema); // Create a Mongoose model named 'User' using the defined schema

module.exports = User; // Export the User model for use in other files (e.g., controller.js)