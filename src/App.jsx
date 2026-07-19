import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Home from './pages/home/Home'
import PublicLayout from './publicLayout/PublicLayout'

function App() {

  return (
    <>
      <BrowserRouter>

      <Routes>
        <Route element={<PublicLayout />}>
           <Route path="/" element={<Home />} />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
