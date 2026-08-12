import { Routes, Route } from "react-router-dom"
import CreateTask from "./pages/CreateTask"
import TaskList from "./pages/TaskList"
import Navbar from "./components/Navbar"


function App() {


  return (
    <>
     <Navbar/>
    <Routes>
         <Route  path="/"  element={<CreateTask/>} />
         <Route  path="/tasklist"  element={<TaskList/>} />
    </Routes>
     
    </>
  )
}

export default App
