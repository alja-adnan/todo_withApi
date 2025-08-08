import { useEffect, useState } from "react";
import {createTodo} from "../services/todoservice";
import { Link } from "react-router-dom";

function CreateTodo()
{
    const [task, setTask]=useState();
    const [id,setId]=useState();
    const [status,setStatus]=useState("false");
   
  
   const handleSubmit = async (e) => {
    e.preventDefault();

    const newTodo = {
      title: task,
      id: parseInt(id),
      completed: status === true || status === "true",
    };

      try {
      await createTodo(newTodo);
      alert("Task created successfully!");}
      catch(error){
         alert("Failed to create task.");
      }
    };
    return (
  <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <form  onSubmit={handleSubmit}className="space-y-4">
        <h2>ADD TASK</h2>
      <input type="text" placeholder="task"  value={task} onChange={(e)=>setTask(e.target.value)} required
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <input type="text" placeholder="id" value={id} onChange={(e)=>setId(e.target.value)} required
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      <label>Complete</label>
      <input type="text" placeholder="Status" value={status} onChange={(e)=>setStatus(e.target.value)} required
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      <button
        type="submit"
        className="mb-6 text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5"
      >
        Submit
      </button>
      <Link to="/todolist">
               <button  className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">
               Back
                </button>
            </Link>
    </form>
  </div>
  );

}
export default CreateTodo
