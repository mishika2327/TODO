const express=require("express");
//const connectDb = require("./DB/connectDb");

require("dotenv").config();
console.log("Loaded DB_URL:", process.env.DB_URL); // Debug line
const connectDb = require("./DB/connectDb");

connectDb();


const app=express();
const PORT= 4000;

const path= require("path");
//routers
const todoRouter=require("./routes/todo.routes");

require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use(express.static(path.join(__dirname,"public")));

//routes
app.use("/todo",todoRouter);



app.get("/",(req,res)=>{});
connectDb().then(()=>{
app.listen(PORT, ()=> console.log("Server is running on port : "+PORT));
}).catch((error)=>console.log(error))
