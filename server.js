const express = require("express");

const cors = require("cors");

const app = express();

// Middleware

app.use(cors());

app.use(express.json());

// Sample API Data

const tasks = [

    {
        id: 1,
        title: "Learn React"
    },

    {
        id: 2,
        title: "Build API"
    },

    {
        id: 3,
        title: "Connect Frontend"
    }

];

// API Route

app.get("/api/tasks", (req, res) => {

    res.json(tasks);
});

// Server Port

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Backend running on http://localhost:${PORT}`
    );

});