import React from 'react'
import { GlobalContext } from '../../context/Global'
import RecipeItem from '../../Components/RecipeItem'
import { useContext } from 'react'
const Favourite = () => {
  const {favList}=useContext(GlobalContext)
   
    return (
      <div className='py-8 container mx-auto flex flex-wrap justify-center gap-5'>
        {
          favList && favList.length>0?
          favList.map((item)=>
          {
             return <RecipeItem item={item}/>
          })
          :<div> <p className='lg:text-4xl text-xl text-center text-black font-extrabold'>No favourites yet !</p></div>
        }
      </div>
    )
}

export default Favourite
