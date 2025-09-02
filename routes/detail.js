const express=require('express');
const Home=require('../model/home');
const detail=express.Router();

detail.get('/detail/:id',(req,res)=>{
  const id=req.params.id;
  // console.log(id);
  // Home.fetchall()
  Home.fetchall().then(([arr,feild])=>{
    const lama=arr.find(item => item.id==id);
    console.log(lama);
    res.render('detail',{arr:[lama]});
  }).catch(err =>{
    console.log("this is the error of the code ",err);
  })

})
module.exports=detail;