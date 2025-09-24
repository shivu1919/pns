import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Student from './pages/Student'
import AllStudent from './pages/AllStudent'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/student" element={<Student/>}></Route>
            <Route path="/all-students" element={<AllStudent/>}></Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App