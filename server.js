const express = require("express");
const app = express();
const { shortUrlFunc, redirectFunc } = require("./controllers/url.controller");
const mongoose = require("mongoose");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get('/', (req, res) => {
    res.render("index", { shortUrl: null });
});

app.post("/submit", shortUrlFunc);
app.get("/:slug", redirectFunc);

mongoose.connect("mongodb://localhost:27017/urlShortner")
    .then(() => {
        console.log("Database connected!");
    })
    .catch((err) => {
        console.log(err.message);
    });

const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});