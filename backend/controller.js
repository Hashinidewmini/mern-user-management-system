const User = require('./model'); // Import the User model from the model.js file


// Writing CRUD Services

//GET API to get user by ID
const getUsers =(req, res, next) => { // after req and res, we can add next as a parameter to handle errors and pass control to the next middleware function in the stack if needed. This is useful for error handling and ensuring that the request-response cycle continues smoothly.
    User.find()
        .then(response => { //promise-base approach means that we can handle asynchronous operations using .then() and .catch() methods
            res.json({  response  })
        })
        .catch(error => {
            res.json({ error })
        })
}

// POST API to add a new user
const addUser = (req, res, next) => {
    const user = new User({
        id: req.body.id,
        name: req.body.name,
    });
    user.save()
    .then(response => { 
        res.json({  response  })
    })
    .catch(error => {
        res.json({ error})
    })
}

// UPDATE API to update a user's name by ID
const updateUser = (req, res, next) => {
    const id = req.body.id; // Get the 'id' from the request body
    const name = req.body.name; // Get the 'name' from the request body
    // const { id, name } = req.body; // Destructure id and name from the request body
    User.updateOne({ id: id }, {$set: {name: name}}) // Update the user with the specified ID and set the new name
    .then(response => { 
        res.json({  response  })
    })
    .catch(error => {
        res.json({ error})
    })
}

// DELETE API to delete a user by ID
const deleteUser = (req, res, next) => {
    const id = req.body.id; // Get the 'id' from the request body
    User.deleteOne({ id: id }) // Delete the user with the specified ID
    .then(response => { 
        res.json({  response  })
    })
    .catch(error => {
        res.json({ error})
    })
}

exports.getUsers = getUsers; //Export the getUsers function so that it can be used in other files
exports.addUser = addUser; //Export the addUser function so that it can be used in other files
exports.updateUser = updateUser; //Export the updateUser function so that it can be used in other files
exports.deleteUser = deleteUser; //Export the deleteUser function so that it can be used in other files