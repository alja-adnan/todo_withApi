import { Link } from "react-router-dom";

function Welcome(){
    return(
        <div>
            <h2 className="mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl text-emerald-900 ">Todo list</h2>
            <Link to="/todolist">
               <button  className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">
                Todo List
                </button>
            </Link>
        </div>
    )
}
export default Welcome