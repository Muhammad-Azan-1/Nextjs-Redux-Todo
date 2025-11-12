'use client'
//components
import Input from "../Input/Input";
import Button from "../Button/Button";

// states
import {memo , useState} from "react";



const AddToCart = () => {
    const [input , setInput] = useState('')

    
  return (
 <>
    <div className='w-full rounded-4xl flex bg-bg-input justify-center relative'>
      <Input input={input} setInput={setInput}/>
      <Button input={input} setInput={setInput}/>
    </div>
 </>
  )
}


export default memo(AddToCart)