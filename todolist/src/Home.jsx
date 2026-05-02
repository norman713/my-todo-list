import React, { useState } from "react";
import Create from "./Create";
import "./App.css";
import { useEffect } from "react";
import axios from "axios";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";

function Home() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/todos")
      .then((res) => {
        setTodos(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleEdit = (id) => {
    axios
      .put("http://localhost:3001/api/todos/" + id)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDelete = (id) => {
    axios
      .delete("http://localhost:3001/api/todos/" + id)
      .then((res) => {
        location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="home">
      <h2>Todo List</h2>
      <Create />
      {todos.length === 0 ? (
        <div>
          <h2>No Record</h2>
        </div>
      ) : (
        todos.map((todo) => (
          <div className="item">
            <div className="gap" onClick={() => handleEdit(todo._id)}>
              {todo.onDone ? <FaCheckCircle /> : <FaCircle />}
              {todo.onDone ? (
                <div className="line">{todo.task}</div>
              ) : (
                <div>{todo.task}</div>
              )}
            </div>
            <FaRegTrashAlt onClick={() => handleDelete(todo._id)} />
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
