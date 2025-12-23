const express = require("express");
const app = express();
app.use(express.json());

let queue = [];
let players = {};

app.get("/", (req,res)=>res.send("Server works"));

app.post("/join", (req,res)=>{
  const {id} = req.body;
  if(queue.includes(id)) return res.json({ok:false});
  queue.push(id);
  res.json({ok:true, queue});
});

app.post("/result", (req,res)=>{
  const {winner, loser} = req.body;
  players[winner] = players[winner] || {elo:1000, games:0};
  players[loser] = players[loser] || {elo:1000, games:0};
  players[winner].elo += 25;
  players[loser].elo -= 25;
  players[winner].games++;
  players[loser].games++;
  res.json(players);
});

app.listen(3000, ()=>console.log("Started on 3000"));
