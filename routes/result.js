const express=require('express');
const Home=require('../model/home');
const result=express.Router();

// let arr=[];
result.post('/result',(req,res)=>{
  // arr.push(req.body);
  // // console.log("you aree in the result page")
  // const {name,std}=req.body;
  // const creatingobj=new Home(name,std);
  // creatingobj.save();
  // const arr=Home.fetchall();
  // res.render('result',{arr:arr});

  const {name,std,id}=req.body;
  const creatingobj=new Home(name,std,id);
  creatingobj.save();
  Home.fetchall().then(([arr,feild])=>{
    console.log(arr);
    res.render('result',{arr:arr});
  }).catch(err =>{
    console.log(err);
  })



})
module.exports=result;