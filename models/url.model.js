const mongoose = require("mongoose");

const urlSchema = mongoose.Schema({
    longUrl: String,
    shortUrl: String
});

module.exports = mongoose.model("URL", urlSchema);