const express=require('express');
const path=require('path');
const home=require('./routes/home');
const login=require('./routes/login');
const result=require('./routes/result');
const saradata=require('./routes/saradata');
const detail=require('./routes/detail');

const app=express();

const port=7654;

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(home);
app.use(login);
app.use(result);
app.use(saradata);
app.use(detail);


app.listen(port,()=>{
  console.log(`this is the code of the year http://localhost:${port}`);
})