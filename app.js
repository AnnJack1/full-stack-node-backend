//setup
const express = require("express")
var cors = require('cors')
//activate
const app = express()
app.use(cors())
const router = express.Router()

//start web server


//making an api using routes
//routes used to handle browsing requests
//get request when someone goes to http://localhost:3000/hello
//app.get("/hello",function(req,res){
  //  res.send("<h1>Hello Express</h1>")
//})

//app.get("/goodbye",function(req,res){
  // res.send("<h1>Goodbye, Express!</h1>");
//});
router.get("/songs", function(req, res) {
    const songs = [
    {
        title: "We Found Love",
        artist: "Rihanna",
        popularity: 10,
        releaseDate: new Date(2011, 9, 22),
        genre: ["electro house"]
    },
    {
        title: "Happy",
        artist: "Pharrell Williams",
        popularity: 10,
        releaseDate: new Date(2013, 11, 21),
        genre: ["soul", "new soul"]
    }
];


    res.json(songs);
});

app.use("/api", router)
app.listen(3000)