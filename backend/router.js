const express = require('express');
const router = express.Router(); // Create a new router object using Express
const controller = require('./controller'); // Import the controller module that contains the logic for handling requests

router.get('/users', controller.getUsers); // Define a route for GET requests to '/users' and associate it with the getUsers function in the controller
router.post('/createusers', controller.addUser); // Define a route for POST requests to '/createusers' and associate it with the addUser function in the controller
router.post('/updateusers', controller.updateUser); // Define a route for POST requests to '/updateusers' and associate it with the updateUser function in the controller
router.post('/deleteusers', controller.deleteUser); // Define a route for POST requests to '/deleteusers' and associate it with the deleteUser function in the controller

module.exports = router; // Export the router object for use in other files (e.g., server.js)