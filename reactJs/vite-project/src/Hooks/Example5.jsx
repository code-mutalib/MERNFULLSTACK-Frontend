import React from 'react'
import { useState } from 'react';

const Example5 = () => {
     const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (task.trim()) {  //trim() removes the empty spaces before and after text
      setTodos([...todos, task]);  //This adds the new task to the existing todos array.
      setTask(""); //Clears the input box after adding a task.
    }
}
  return (
    <>
     <input value={task} onChange={e => setTask(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>{todos.map((t, i) => <li key={i}> {t} </li>)}</ul> 
      {/* key={i} is a unique key for React to identify each list item. */}
    </>
  )
}

export default Example5