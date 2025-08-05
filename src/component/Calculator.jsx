import React, { useState } from 'react'

const Calculator = () => {

    const [input, setInput]= useState("")

    const handleClick = (value)=>{
        setInput((prev)=> prev + value)
    }

    const clear = () =>{
        setInput("")
    }

    const calculate =()=>{
        setInput(eval(input).toString());
    }



  return (
    <>
    <div className=" grid justify-center items-center w-full">

    <h1 className='text-4xl w-full bg-black text-white px-4 py-3 flex justify-center'>Calculator</h1>
    <div className=' flex justify-center flex-col items-center p-5 bg-amber-200 w-md'>
      <input
      className='border w-full px-4 py-2 rounded-xl text-2xl'
       type="text" value={input} readOnly/>
       <div className=' grid grid-cols-4 mt-3'>
       {"123+456-789*/0".split("").map((c) => (
             <button key={c} 
             onClick={()=>{
                handleClick(c)
             }}
             className=' bg-blue-500 h-15 w-15 rounded-[50%] text-3xl items-center p-1 m-2 cursor-pointer hover:bg-blue-300'>
             {c}
             </button>
        ))}
       
        <button className=' bg-blue-500 h-15 w-15 rounded-[50%] text-3xl items-center p-1 m-2 cursor-pointer' onClick={calculate} >=</button>
        <button className=' bg-blue-500 h-15 w-15 rounded-[50%] text-3xl items-center p-1 m-2 cursor-pointer' onClick={clear}>AC</button>

       </div>
    </div>
    </div>
</>
  )
}

export default Calculator
