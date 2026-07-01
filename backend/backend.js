const express = require("express");

const app = express();

app.use(express.json());

app.post("/add", (req, res) => {
    const { a, b } = req.body;

    const sum = Number(a) + Number(b);

    res.json({
        result: sum
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});