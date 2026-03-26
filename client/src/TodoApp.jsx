import React, { useEffect, useState } from "react";
import "./TodoApp.css";
import axios from "axios";

function TodoApp() {
  const [enteredTask, setEnteredTask] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:8000/getTask");
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (enteredTask.trim() !== "") {
      await axios.post("http://localhost:8000/newTask", {
        newTask: enteredTask,
      });
      fetchTasks();
      setEnteredTask("");
    }
  };

  const deleteTodo = (id) => {
    axios
      .delete(`http://localhost:8000/deleteTask/${id}`)
      .then(() => fetchTasks());
  };

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>

      <div className="input-group">
        <input
          type="text"
          value={enteredTask}
          onChange={(e) => setEnteredTask(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button className="add-btn" onClick={addTodo}>
          Add
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((item) => (
          <li key={item._id} className={item.completed ? "completed" : ""}>
            {item.text}
            <button className="delete-btn" onClick={() => deleteTodo(item._id)}>
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
