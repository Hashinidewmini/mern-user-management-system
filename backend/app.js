const express = require('express'); // Import the Express library
const app = express(); // Create an Express application
const cors = require('cors'); // Import the CORS middleware
const controller = require('./controller'); // Import the controller module that contains the logic for handling requests

app.use(cors()); // Enable CORS for all routes(blocks cross-origin requests)

app.use(  // Middleware to parse incoming request bodies in a middleware before your handlers, available under the req.body property.
    express.urlencoded({
        extended: true, // Allow for rich objects and arrays(nested) to be encoded into the URL-encoded format, 
                        // otherwise only arrays and strings can be encoded.
    })
)

app.use(express.json()); // Middleware to convert data we passed with the request,response body into JSON format

// Define a route for GET requests to '/users' (REST API endpoint to get all users)/ GET API
app.get('/users', (req, res) => {
    controller.getUsers((req, res, next) => {
        res.send(users);
    });
});

app.post('/createusers', (req, res) => {
    controller.addUsers(req.body, (callack) => {
        res.send(users);
    });
});

app.post('/updateusers', (req, res) => {
    controller.updateUsers(req.body, (callack) => {
        res.send(callack);
    });
});

app.post('/deleteusers', (req, res) => {
    controller.deleteUsers(req.body, (callack) => {
        res.send(callack);
    });
});



module.exports = app; // Export the Express application for use in other files (e.g., server.js)