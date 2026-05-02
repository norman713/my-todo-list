import React, { useState } from "react";
import "./App.css";
import axios from "axios";
function Create() {
  const [task, setTask] = useState("");
  const handleAdd = () => {
    axios
      .post("http://localhost:3001/api/todos", { task: task })
      .then((res) => {
        location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <input
        className="input"
        type="text"
        value={task}
        onChange={(e) => {
          setTask(e.target.value);
        }}
      />

      <button className="btn" type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default Create;
