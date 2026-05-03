import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import { Route, Routes, Link } from 'react-router-dom'
import Home from './components/Home'
import Services from './components/Services'
import Products from './components/Products'
import Courses from './components/Courses'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header></Header>
     <Routes>
      <Route path='/' element={Home}></Route>
      <Route path='/services' element={Services}></Route>
      <Route path='/products' element={Products}></Route>
      <Route path='/courses' element={Courses}></Route>
     </Routes>
    </>
  )
}

export default App
