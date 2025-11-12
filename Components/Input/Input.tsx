import React, {memo} from 'react'
import { InputProps } from '@/app/types/todo';



const Input = ({setInput , input} : InputProps) => {

  return (
  <>
     <input
     className='w-full text-[18px] outline-0 p-5 bg-bg-input font-poppins  rounded-l-4xl placeholder:text-[18px]'
     placeholder='Add your task' 
     type="text"
     value={input}
     onChange={(e)=>{
       setInput && setInput(e.target.value)
      }}
      />
  </>
  )
}

export default memo(Input)