
import React , {memo} from 'react'
import { useDispatch,useSelector} from 'react-redux'
import { addTodo , setTodoError } from '@/redux/reducers/todoReducer'
import { InputProps } from '@/app/types/todo'

const Button = ({input,  setInput} : InputProps) => {
    const state = useSelector((state : any)=> state?.todoState.error)
    const dispatch = useDispatch()
    console.log(state)

    const handleAddTodoClick = (e : React.MouseEvent<HTMLButtonElement , MouseEvent> , input : string) => {
        e.preventDefault()
        if(input.trim() !== ""){
        dispatch(addTodo(input))
        setInput('')
        dispatch(setTodoError(true))
        }else{
        dispatch(setTodoError("Please enter a value first"))
        console.log("Action dispatch successfully for empty input")
        }
     
    }

  return (
    <>
     <button onClick={(e)=> handleAddTodoClick(e,input)} className='relative rounded-[35px] px-12 text-[20px] bg-bg-button text-white cursor-pointer'>Add</button>
     </>

  )
}

export default memo(Button)