import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './pages/home/Home'
import Favourite from './pages/favourite/Favourite'
import Details from './pages/details/Details'
const App = () => {
  return (
    <div className='min-h-screen bg-white text-gray-600 text-lg'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/favourite' element={<Favourite/>} />
        <Route path='/recipe-item/:id' element={<Details/>} />
      </Routes>
    </div>
  )
}

export default App
