import { HomePage } from "./Pages/HomePage";
import { About } from "./Pages/About";
import { ContactMe } from "./Pages/ContactMe";
import { Routes, Route } from "react-router-dom";
import './App.css'


function App() {
  return (
  <Routes>
  <Route path="/" element={<HomePage />}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/ContactMe" element={<ContactMe />}/>
  </Routes>
    
  )
}


export default App