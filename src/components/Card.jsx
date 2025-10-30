import React from 'react'

const Card = (props) => {
  return (
    <>
         <div  className=' backdrop-blur-[10px] h-auto w-[400px] m-6 rounded-[10px] '>
           <div className='flex p-2 items-start justify-around'>
  <div className='flex-1 min-w-0'>
    <h1 className='text-[25px] font-semibold  leading-tight overflow-hidden'>
      {props.head}
    </h1>
  </div>
  <span className='text-sm opacity-80 whitespace-nowrap ml-2'>
    📅 {props.date}
  </span>
   <button className=" text-white h-[15px] flex items-center justify-center     w-[15px] rounded-[20px] cursor-pointer ml-3" onClick={props.delete}>❌</button>
</div>

            <p className=' text-[20px]   mt-1 p-2 h-[100px] overflow-y-auto wrap-break-word       '>{props.disc}</p>
           
        </div>
    </>
  )
}

export default Card