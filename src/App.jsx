import { Routes, Route } from 'react-router'
import './App.css'
import { Home } from "./pages/Home/Home.jsx"
import { MyProjects } from "./pages/MyProjects/MyProjects.jsx"
import { Chat } from "./pages/Chat/Chat.jsx"


function App() {  
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/MyProjects" element={<MyProjects/>}></Route>
        <Route path="/Chat" element={<Chat/>}></Route>
      </Routes>
    </>
  )
}

export default App
