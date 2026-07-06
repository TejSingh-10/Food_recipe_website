import React, { useState } from 'react'
import { createContext } from 'react'
import { useNavigate } from 'react-router-dom'

export const GlobalContext=createContext(null)
const Global = ({children}) => {
    const [searchParam,setSearchParam]=useState('')
    const [loading,setLoading]=useState(false)
    const [recipeList,setRecipeList]=useState([])
    const [recipeDetailList,setRecipeDetailList]=useState(null)
    const [favList,setFavList]=useState([])
    const navigate =useNavigate()
    async function handleSubmit(e)
    {
        e.preventDefault()
        setLoading(true)

        try{
            const response=await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`)
            const data = await response.json()
            if(data?.data?.recipes)
            {
              setRecipeList(data?.data?.recipes)
              setLoading(false)
              setSearchParam("")
              navigate('/')
            }
        }catch(error)
        {
          console.error(error)
          setLoading(false)
          setSearchParam("")
        }
    }
      function handleFavourite(currentItem)
      {
          let cpyFav=[...favList]
          const index =cpyFav.findIndex((item)=> item.id === currentItem.id)
          if(index===-1)
          {
            cpyFav.push(currentItem)
          }else{
            cpyFav.splice(index,1)
          }

          setFavList(cpyFav)
      }
    console.log(loading,recipeList)
  return <GlobalContext.Provider 
  value={{searchParam,recipeList,
          loading,setSearchParam,handleSubmit,recipeDetailList,
          setRecipeDetailList,
          handleFavourite,
          favList
          }}>
    {children}
  </GlobalContext.Provider>
}

export default Global
