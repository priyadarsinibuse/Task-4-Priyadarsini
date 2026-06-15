const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let users = [
    { id: 1, name: "Priya" },
    { id: 2, name: "Ajay" }
];

// GET - Fetch Users
app.get("/users", (req, res) => {
    res.status(200).json(users);
});

// POST - Add User
app.post("/users", (req, res) => {

    if (!req.body.name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// PUT - Complete Update
app.put("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name;

    res.status(200).json(user);
});

// PATCH - Partial Update
app.patch("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (req.body.name) {
        user.name = req.body.name;
    }

    res.status(200).json(user);
});

// DELETE - Remove User
app.delete("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        message: "User deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});