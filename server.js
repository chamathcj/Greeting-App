const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({extended:true}));

app.use(express.static("public"));

app.get("/", (req,res)=>{
res.sendFile(path.join(__dirname,"views","index.html"));
});

app.post("/submit",(req,res)=>{

const name = req.body.username;

res.redirect(`/greeting?name=${encodeURIComponent(name)}`);

});

app.get("/greeting",(req,res)=>{
res.sendFile(path.join(__dirname,"views","greeting.html"));
});

app.listen(PORT,()=>{
console.log("Server running at http://localhost:3000");
});
