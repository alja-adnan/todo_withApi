
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Todolist from "./Components/todolist";
import SingleTodo from "./Components/singletodo";
import Welcome from "./Components/welcome";
import CreateTodo from "./Components/createtodo";


function App() {
  

  return (
    <div>
       <BrowserRouter>
       <Routes>
       <Route path='/'  element={<Welcome/>}></Route>
      <Route path='/todolist'  element={<Todolist/>}> </Route>  
      <Route path="/todolist/:id" element={<SingleTodo/>}/>
     
      

    

    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
