let arr=[];
const db=require('../database/kam');
module.exports=class Home{
  constructor(name,std){
    this.name=name;
    this.std=std;
  }
  save(){
   
    arr.push(this);
  }
  static fetchall(){
    return db.execute('SELECT *from bas');
  }
}