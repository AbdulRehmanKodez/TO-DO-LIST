import React, { useState } from 'react'
import Card from '../components/Card'

const Home = () => {
    const [showform, setShowform] = useState(false)
    const [cards, setCards] = useState([])
    const [heading, setHeading] = useState('')
    const [discrption, setDiscrption] = useState('')
    const [date, setDate] = useState('')
    const delCard =(index)=>{
     setCards(cards.filter((p,i)=>i!==index))
    }
      const submithandler = (e)=>{
         e.preventDefault()
         const newCard = {head:heading,disc:discrption,da:date}
         setCards([...cards,newCard])
         setHeading('')
         setDiscrption('')
         setShowform(false)
      }
  return (
    <div className=' min-h-screen w-full bg-[url("/things/meoo.jpg")] bg-cover  bg-fixed overflow-y-auto    '>
        <div>
            <h1 className='flex items-center justify-center text-[90px]'>TASKS TO DO</h1>
        </div>
       <div className='flex flex-wrap'>
        <div className=' h-[100px]  w-full flex items-center justify-center '>

         <button onClick={()=>{
            setShowform(true)
         }} className='backdrop-blur-[10px] rounded-full h-[81px] w-[81px]  text-4xl cursor-pointer '>+</button>
        </div>
        {showform && (
  <div onClick={()=>{
    setShowform(false)
  }} className="fixed inset-0 z-10 bg-black/50 flex items-center justify-center">
    <div onClick={(e)=>{
        e.stopPropagation()
    }} className="backdrop-blur-[10px] h-[200px] w-[400px] rounded-[10px] p-3">
      <form onSubmit={submithandler} className="flex flex-col gap-2">
        <div className='flex'>
        <input
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          className="h-[41px] text-[25px] outline-none"
          placeholder="Enter your heading" required
        />
        <input value={date} onChange={(e)=>{
            setDate(e.target.value)
        }} type="date" name="" id="" />
        </div>
        <textarea
          value={discrption}
          onChange={(e) => setDiscrption(e.target.value)}
          className="text-[18px] h-[81px] outline-none p-2"
          placeholder="Enter Task" required
        ></textarea>
        <button
          type="submit"
          className="bg-indigo-900 text-white h-[35px] rounded-[20px] cursor-pointer"
        >
          Create Task
        </button>
      </form>
    </div>
  </div>
)}

            {
                cards.map((items,index)=>{
                    
                    return <Card key={index} head={items.head} disc={items.disc} date={items.da} delete={()=>{delCard(index)}} />
                })
           
            }
       </div>
    </div>
  )
}

export default Home