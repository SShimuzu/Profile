import { Routes, Route } from 'react-router'
import './App.css'
import Compability from './components/Compability/Compability.jsx'
import Nav from './components/Nav/Nav.jsx'
import { Home } from "./pages/Home/Home.jsx"
import { MyProjects } from "./pages/MyProjects/MyProjects.jsx"
import { Chat } from "./pages/Chat/Chat.jsx"
import { NotFound } from "./pages/404/NotFound.jsx"


function App() {  
  const links = {
    "mainlink": "",
    "secondlink": "MyProjects",
    "thirdlink": "Chat"
  }

  return (
    <>
      <Compability></Compability>

      <Nav 
        firstlink={links["mainlink"]} 
        secondlink={links["secondlink"]} 
        thirdlink={links["thirdlink"]}>
      </Nav>

      <Routes>
        <Route path={`/${links["mainlink"]}`} element={<Home/>} />
        <Route path={`/${links["secondlink"]}`} element={<MyProjects/>} />
        <Route path={`/${links["thirdlink"]}`} element={<Chat/>} />
        
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </>
  )
}

export default App
