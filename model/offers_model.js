
const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
    id:String,
    name:String,
    pirce: Number,
    discount: String,
    expiry: String,
    description: String,
    background_img:String

});

module.exports = mongoose.model("offer", offerSchema);