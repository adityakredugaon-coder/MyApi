const { error } = require("console");
const db=require("./db");
const exp=require("express");
const app=exp();
app.use(exp.json());

app.post("/newStudent", (req, res) => {
  const students = req.body;

  if (!Array.isArray(students)) {
    return res.status(400).send("Array of students required");
  }

  const sql = "INSERT INTO students(name, email) VALUES ?";

  const values = students.map(s => [s.name, s.email]);

  db.query(sql, [values], (error, result) => {
    if (error) {
      res.status(500).send("Students not added");
    } else {
      res.status(201).json({
        message: "Students added successfully",
        count: result.affectedRows
      });
    }
  });
});


app.get("/ShowStudents",(req,res)=>{
  const sql="SELECT * FROM Students";
  db.query(sql,(error,result)=>{
    if(error){
      res.send("Students not get")
    }else{
      res.json(result)
    }
  })
})

app.put("/UpdateStudents/:id", (req, res) => {
  const { name, email } = req.body;
  const { id } = req.params;

  if (!name || !email) {
    return res.status(400).send("Name and Email required");
  }

  const sql = "UPDATE Students SET name=?, email=? WHERE id=?";

  db.query(sql, [name, email, id], (error, result) => {
    if (error) {
      console.log(error);
      res.status(500).send("Student not updated");
    } else {
      res.json({
        message: "Student Update Success ",
        data: result
      });
    }
  });
});

app.delete("/deleteStudent/:id",(req,res)=>{
const {id}=req.params;
const sql="DELETE FROM Students WHERE id=?"
db.query(sql,[id],(error,result)=>{
  if(error){
    console.log("Student not deleted");
    res.send("Student not deleted")
  }else{
    res.json({
      message:"Student is deleted",
      data:result
    })
  }
})
})






app.listen(4000,()=>{
console.log("Server started port number 4000");
})