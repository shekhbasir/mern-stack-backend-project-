const mysql=require('mysql2');
const pool=mysql.createPool({
  host:'localhost',
  user:'root',
  password:'basir@786',
  database:'morning'
})
module.exports=pool.promise();