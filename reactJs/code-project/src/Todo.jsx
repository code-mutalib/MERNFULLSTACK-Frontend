import react, { useState } from "react";

     const Todo=()=>{
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Simple To-Do App</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 border p-2 rounded"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-600 text-black rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex justify-between items-center p-2 border rounded"
          >
            <span>{t}</span>
            <button
              onClick={() => deleteTask(index)}
              className="px-2 py-1 bg-red-500 text-black rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo