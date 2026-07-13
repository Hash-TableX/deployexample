const express = require('express');


const app = express();

app.get('/',(req,res)=>{
  res.send("Hello world");
})

app.get('/about',(req,res)=>{
  res.send("This is my about page");
})

app.get('/home',(req,res)=>{
  res.send("This is home page");
})

app.listen(3000);//Port process se communicate karne ke kaam me aata hai