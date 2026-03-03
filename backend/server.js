const express = require('express'); // Import the Express library
const app = express(); // Create an Express application
const cors = require('cors'); // Import the CORS middleware
const port = 3001;
const host = 'localhost';
const mongoose = require('mongoose'); // Import the Mongoose library for MongoDB interaction
const router = require('./router'); // Import the router module that contains the route definitions

app.use(cors()); // Enable CORS for all routes(blocks cross-origin requests)
app.use(express.json()); // Middleware to convert data we passed with the request,response body into JSON format

const uri = 'mongodb+srv://hashinifdo:hashinifdo2004@cluster0.dznoo5y.mongodb.net/?appName=Cluster0'; // MongoDB connection URI

const connect = async () => { 
    try{
        await mongoose.connect(uri); // Connect to the MongoDB database using Mongoose
        console.log('Connected to MongoDB'); 
    }
    catch(error){
        console.log('Error connecting to MongoDB:', error); 
   }
};

connect();

const server = app.listen(port, host, () => { // Start the server and listen on port 3001
    console.log(`Node server is listening to ${server.address().port}`); // Log a message to the console when the server starts
});

app.use('/api', router); // Use the router for all routes that start with '/api' (e.g., '/api/users', '/api/createusers', etc.)