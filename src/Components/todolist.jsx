import React, { useEffect, useState } from "react";
import { getTodos,createTodo ,deleteTodo, updateTodo } from "../services/todoservice";
import { Link } from "react-router-dom";

const Todolist = () => {
  const [todos, setTodos] = useState([]);
  const [add ,setAdd] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");


  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        setTodos(data); 
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };

    fetchTodos();
  }, []);



const handleSubmit = async (e) => {
  e.preventDefault();
  const newTodo = await createTodo({
    title: add,
    completed: false,
    userId: 1
  });
  setTodos([newTodo, ...todos]); 
  setAdd("");
};


  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
  };

    const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((todo) => todo.id !== id));
  };


  
  const handleUpdate = async (id) => {
    try {
      const updated = await updateTodo(id, {
        title: editTitle,
        completed: false,
        userId: 1,
      });

      setTodos(todos.map((todo) => (todo.id === id ? updated : todo)));
      setEditId(null);
      setEditTitle("");
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-emerald-800">Todo List</h2>
       <form>
        <input type="text" placeholder="Add Task Here"  value={add} onChange={(e)=>setAdd(e.target.value)} />
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-1 rounded me-2 hover:bg-blue-700" >ADD</button>
       </form>
        <ul className="space-y-4">
          {todos.map((todo) => (
            <li key={todo.id} className="border p-4 rounded shadow">
              {editId === todo.id ? (
                <div>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="border px-2 py-1 rounded me-2"
                  />
                  <button
                    onClick={() => handleUpdate(todo.id)}
                    className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 me-2"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-600 text-white px-4 py-1 rounded hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-lg font-medium mb-2">{todo.title}</p>
                  <Link to={`/todolist/${todo.id}`}>
                    <button className="bg-blue-600 text-white px-4 py-1 rounded me-2 hover:bg-blue-700">
                      View
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="bg-blue-600 text-white px-4 py-1 rounded me-2 hover:bg-blue-700"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEdit(todo)}
                    className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                  >
                   Update
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
   
    </div>
  );
};

export default Todolist;
