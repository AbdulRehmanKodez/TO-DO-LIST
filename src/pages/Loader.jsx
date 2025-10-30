import React, { useEffect, useState } from 'react'
import { gsap } from "gsap";
import Home from './Home';

const Loader = () => {
  
    useEffect(
        
        ()=>{
        const tl = gsap.timeline({
          
        })
       tl.from('.sptext',{
         opacity:0,
         duration:1,
         y:100,
         stagger:{
            amount:0.3
         }
        })
        tl.to('.sptext',{
            delay:-0.6,
         opacity:0,
         y:100,
         duration:1,
         stagger:{
            amount:0.3
         }
        })
    })
         
    const text = 'TODO-LIST'
    const spilit = text.split('')
 
    
  
    
  return (
    <div className='h-screen w-full bg-stone-800 flex items-center justify-center'>
      <div>
        
       <h1 className=' text-[150px] font-bold '>
        {spilit.map((char,i)=>{
           
           
            return(

                <span key={i} className='sptext inline-block mx-[3px]' >{char}</span>
            )
        })}
        </h1>
      </div>
    </div>
  )
}

export default Loader