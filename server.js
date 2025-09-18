// import express from "express";
const  express = require ("express");
require("dotenv").config();

require("./database/conn.js");
const productModel = require("./model/product_model.js");



console.log("hello this is my first server");
const  app = express();
const PORT = 2030 || process.env.PORT;
app.get("/", (req , res)=>{
    res.send("hello this is my first server  ")
});

app.get("/offers", (req, res)=>{
    res.json([
        {id:1, name:"shoes", discount:"50%" , expiry:"31st dec" , descripion:"this is a very good shoes"},
         {id:2, name:"kawasaki ninja", discount:"80%" , expiry:"31st dec" , descripion:"this is a very good shoes"},
          {id:3, name:"books", discount:"70%" , expiry:"31st dec" , descripion:"this is a very good shoes"},
           {id:4, name:"car", discount:"90%" , expiry:"31st dec" , descripion:"this is a very good shoes"}
    ]);
});

app.get("/product", async (req, res)=>{
    try {
        const response= await productModel.find();
        res.json(response);
    } catch (err) {
        res.json({error: err});
    }
   
});

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);

});

// console.log("hello i am amardip ");

// // node js runtime of js v8 engine chrome

// // create server
// const http = require("http");

// const server =http.createServer((req, res)=>{
//     res.write("Hello from the node js server");
//     res.end();
// });

// server.listen(2023)


// create get post put delete 
// route , global middlewares
// connecting to databases mongodb, mysql
// authentication(jwt , oAuth)

// advance : stream file (sync and async )
// socket.io 
