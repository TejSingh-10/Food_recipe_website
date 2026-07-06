import React, { useContext } from 'react'
import { GlobalContext } from '../../context/Global'
import RecipeItem from '../../Components/RecipeItem'

const Home = () => {
  const {recipeList,loading}=useContext(GlobalContext)
  if(loading) return <div>loading please wait .......</div>
  return (
    <div className='py-8 container mx-auto flex flex-wrap justify-center gap-5'>
      {
        recipeList && recipeList.length>0?
        recipeList.map((item)=>
        {
           return <RecipeItem item={item}/>
        })
        :<div> <p className='lg:text-4xl text-xl text-center text-black font-extrabold'>Nothing to show here! please search something</p></div>
      }
    </div>
  )
}

export default Home
