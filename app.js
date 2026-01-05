const express = require("express")
const logger = require("morgan")


const pizzasArr = require("./data/pizzas");

const PORT = 3000

const app = express()

app.use(logger("dev"))
app.use(express.static('public'));

app.get("/", function(req, res, next){
    console.log("we recieved a request for the HOMEPAGE")
    // res.send("<link rel='stylesheet' href='/css/main.css' />  <h1>this is the HOMEPAGE 2</h1> <img src='/images/home.jpg' /> ")
    res.sendFile(__dirname + "/views/home.html");
    
})

app.get("/contact", function(req, res, next){
    console.log("we recieved a request for the CONTACT page")
    res.sendFile(__dirname + "/views/contact.html")
})

app.get("/pizzas", function(req, res, next){
    res.json(pizzasArr)
})

app.listen(PORT, function(){
    console.log(`Server listening on port ${PORT}`)
})