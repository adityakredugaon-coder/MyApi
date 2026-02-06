const { error } = require("console");
const mysql=require("mysql2");
const db=mysql.createConnection({
    host:'localhost',
    user:"root",
    password:"",
    database:"School"
});

db.connect((error)=>{
    if(error){
        console.log("Database is not connected~~~~~~~~~~~~~~~~");
    }else{
        console.log("Database connected successfully🎉🎉🎉🎉🎉");
    }
});

module.exports=db;