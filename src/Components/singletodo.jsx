import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTodoById , deleteTodo , updateTodo} from "../services/todoservice"; 
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function SingleTodo() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  
 const fetchSingleTodo = async () => {
      try {
        const data = await getTodoById(id); 
        setTodo(data);
      } catch (err) {
        console.error("Error fetching todo:", err);
        alert("error")
      }
    };


  useEffect(() => {
    fetchSingleTodo();
  }, [id]);
 


  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-emerald-700">Todo</h2>

      {todo && (
        <div className="bg-white shadow-lg rounded-lg p-6 border space-y-3">
          <p>
            <span className="font-semibold text-gray-700">ID:</span> {todo.id}
          </p>
          <p>
            <span className="font-semibold text-gray-700">Title:</span> {todo.title}
          </p>
          <p>
            <span className="font-semibold text-gray-700">Completed:</span>{" "}
            <span className={todo.completed ? "text-green-600" : "text-red-600"}>
              {todo.completed ? "Yes" : "No"}
            </span>
          </p>
           <Link to="/todolist">
               <button  className="text-white bg-gray-800 hover:bg-gray-900  text-sm px-5 py-2.5 me-2 mb-2">
               Back
                </button>
            </Link>
          
           
        </div>
      )}
    </div>
  );
}

export default SingleTodo; 