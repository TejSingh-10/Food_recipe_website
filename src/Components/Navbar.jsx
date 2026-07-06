import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { GlobalContext } from '../context/Global'


const Navbar = () => {
    const{searchParam,setSearchParam,handleSubmit}=useContext(GlobalContext)
  return (
    <nav className='flex justify-between items-center py-8 container mx-auto flex-col lg:flex-row lg:gap-0'>
        <h1 className='text-2xl font-semibold'>
            <NavLink 
            to={'/'} 
            className='text-black hover:text-gray-700 transition duration-300 '
             >Food Recipe
             </NavLink>
        </h1>
        <form onSubmit={handleSubmit}>
            <input
                value={searchParam}
                onChange={(e)=>setSearchParam(e.target.value)}
                type='text'
                name='search'   
                placeholder='Enter item....'
                className='bg-white/75 p-3 px-8  rounded-full outline-none lg:w-96 shadow-lg shadow-red-100 focus:shadow-red-200'
            ></input>
        </form >
        <ul className='flex gap-5'>
            <li>
                <NavLink 
            to={'/'} 
            className='text-black hover:text-gray-700 transition duration-300 '
             >Home
             </NavLink>
            </li>
            <li>
                <NavLink 
            to={'/favourite'} 
            className='text-black hover:text-gray-700 transition duration-300 '
             >Favourites
             </NavLink>
            </li>

        </ul>
    </nav>
  )
}

export default Navbar
