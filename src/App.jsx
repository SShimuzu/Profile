import { Routes, Route } from 'react-router'
import './App.css'
import Nav from './components/Nav/Nav.jsx'
import { Home } from "./pages/Home/Home.jsx"
import { MyProjects } from "./pages/MyProjects/MyProjects.jsx"
import { Chat } from "./pages/Chat/Chat.jsx"
import { NotFound } from "../public/404/NotFound.jsx"


function App() {  
  return (
    <>
      <Nav></Nav>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/MyProjects" element={<MyProjects/>}></Route>
        <Route path="/Chat" element={<Chat/>}></Route>
        
        <Route path="*" element={<NotFound/>}></Route>
      </Routes>
    </>
  )
}

export default App
