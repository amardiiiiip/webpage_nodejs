const mongoose = require("mongoose");

mongoose.connect(`mongodb+srv://nikamamardip25_db_user:${process.env.MONGODB_PASS}@ecom.klott03.mongodb.net/?retryWrites=true&w=majority&appName=Ecom`)
.then(()=>{
    console.log("connected to database");
})
.catch((err)=>{
    console.log("disconnected from database",err)
});