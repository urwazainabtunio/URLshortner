const URL = require("../models/url.model");
const { nanoid } = require("nanoid");

const shortUrlFunc = async (req, res) => {
    try {
        const longUrl = req.body.longUrl;
        const shortUrl = nanoid();
        await URL.create({ longUrl, shortUrl });
        res.render("index", { shortUrl });
    } catch(err) {
        console.log(err);
    }
};

const redirectFunc = async (req, res) => {
    try {
        const slug = req.params.slug;
        const found = await URL.findOne({ shortUrl: slug });
        if(found) {
            res.redirect(found.longUrl);
        } else {
            res.status(400).send("Url Not Found");
        }
    } catch(err) {
        console.log(err);
    }
};

module.exports = {
    shortUrlFunc,
    redirectFunc
};