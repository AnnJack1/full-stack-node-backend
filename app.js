//setup
const express = require("express")
//activate
const app = express()
const router = express.Router()

//start web server
app.listen(3000,function(){
   console.log("Listening on port 3000")
})

//making an api using routes
//routes used to handle browsing requests
//get request when someone goes to http://localhost:3000/hello
//app.get("/hello",function(req,res){
  //  res.send("<h1>Hello Express</h1>")
//})

//app.get("/goodbye",function(req,res){
  // res.send("<h1>Goodbye, Express!</h1>");
//});
