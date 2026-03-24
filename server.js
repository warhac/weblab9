const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

app.post("/register", (req,res)=>{

let {regno,name,events} = req.body;

if(!events) return res.send("Select at least 1 event");

if(!Array.isArray(events)) events=[events];

if(events.length>3)
return res.send("Maximum 3 events allowed");

events = events.join(",");

db.query("SELECT * FROM registrations WHERE regno=?",[regno],(err,result)=>{

if(result.length>0)
return res.send("Register Number already exists");

db.query(
"INSERT INTO registrations VALUES (?,?,?)",
[regno,name,events],
(err)=>{
if(err) return res.send("Error");
res.send("Registration Successful");
});

});

});

app.get("/search",(req,res)=>{

let regno=req.query.regno;

db.query(
"SELECT * FROM registrations WHERE regno=?",
[regno],
(err,result)=>{

if(result.length==0)
return res.send("No Record Found");

let r=result[0];

res.send(`
<h3>Register Number: ${r.regno}</h3>
<p>Name: ${r.name}</p>
<p>Events: ${r.events}</p>
`);

});

});

app.listen(3000,()=>console.log("Server running at http://localhost:3000"));