import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Landing from './pages/Landing/Landing'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import About from './pages/About/About'
import TodoList from './pages/Todos/TodoList'
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/Home/HomePage'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/home' element={<HomePage/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/todoList' element={<TodoList/>}/>
      </Routes>  
      <Toaster position='top-center' reverseOrder={false}/>  
    </div>
  )
}

export default App
