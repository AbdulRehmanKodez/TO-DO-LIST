import React, { useEffect, useState } from 'react'
import Loader from './pages/Loader'
import Home from './pages/Home'

const App = () => {
  const [loader, setLoader] = useState(true)
  useEffect(()=>{
    const timer = setTimeout(() => {
      setLoader(false)
      return clearTimeout(timer)
    },1900 );
    
  })
  
  return (
    <>
      {loader?<Loader/>:<Home/>}
    </>
  )
}

export default App