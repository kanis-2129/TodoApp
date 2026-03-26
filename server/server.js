const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose")

const app = express();

app.use(cors());
app.use(express.json());

// Connect backend to database used mongoose
mongoose.connect("mongodb+srv://todoTask_02:Todo@cluster0.gusrbhr.mongodb.net/?appName=Cluster0")
.then(()=>
{
  console.log("Connectedd to db")
})
.catch((err)=>{
  console.log("Error  connecting to db", err)
})

// Schema
const TaskSchema = new mongoose.Schema({
  text:String
})

// Model
const TaskModel = mongoose.model("TaskModel",TaskSchema,"tasks")

let tasks = [];

app.get("/getTask", (req, res) => {
  TaskModel.find()
  .then((tasks)=>
  {
    res.json(tasks)
    console.log("tasks retreived from db" , tasks)
  })
  .catch((err)=>
  {
    console.log("Error retrieving tasks from db" ,err)
  })
});

app.post("/newTask", (req, res) => {
  const newTask = req.body.newTask;
  tasks.push(newTask)
  const newTaskModel = new TaskModel({
    text:newTask
  })

  newTaskModel
  .save()
  .then(()=>
  {
    console.log("task saved to db")
    res.json({tasks})
  })
  .catch((err)=>
  {
    console.log("Error saving task to db",err)
  })
 
});



app.delete("/deleteTask/:id", (req, res) => {
  TaskModel.findByIdAndDelete(req.params.id)
  .then(()=>
  {
    console.log("tasks deleted from db")
    res.json({message:"task deleted successfully"})
  })
  .catch((err)=>
  {
    console.log("Error deleted tasks",err)
  })
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
