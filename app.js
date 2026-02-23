const express = require("express")
var cors = require('cors')

const bodyParser = require("body-parser")
const Song = require("./models/songs")
const app = express()
app.use(cors())

app.use(bodyParser.json())

const router = express.Router()

//grab all songs in db.
router.get("/songs", async function(req, res){
  try{
    const songs = await Song.find({})
    res.send(songs)
    console.log(songs)
  } catch(err){
    console.log(err)
    res.status(500).send(err)
  }
})


router.post("/songs", async (req, res) => {
  try{
    const song = new Song(req.body)
    await song.save()
    res.status(201).json(song)
    console.log(song)

  }
  catch(err){
    res.status(400).send(err)
  }
})

app.use("/api", router)
app.listen(3000)