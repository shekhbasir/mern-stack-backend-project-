const express=require('express');
const home=express.Router();

home.get('/',(req,res)=>{
  console.log("this is the code of the year");
  res.render('home');
})

module.exports=home;