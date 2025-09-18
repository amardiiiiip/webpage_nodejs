const { default: mongoose } = require("mongoose");


const productSchema = new mongoose.Schema({
    id:String,
    name:String,
    pirce: Number,

    description: String,
    category:{
         type: String,
         required: true
    },
    inStock: Boolean,
    product_img:String
})

module.exports = mongoose.model("product", productSchema);