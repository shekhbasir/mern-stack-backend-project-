const express=require('express');

const Home=require('../model/home');
const saradata=express.Router();

saradata.get('/saradata',(req,res)=>{
  // console.log("HEY I AM THE SARA DATA ")
  Home.fetchall().then(([arr,feild])=>{
    res.render('saradata',{arr:arr});
  }).catch(err =>{
    console.log("this is the releted data",err);
  })

})
module.exports=saradata;