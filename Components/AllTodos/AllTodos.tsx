"use client";
import { useSelector, useDispatch } from "react-redux";
import { TodoState } from "@/app/types/todo";
import { FaEdit, FaTrash,FaCheck, FaTimes  } from "react-icons/fa"; // Edit Icon (Pencil)
import {
  deleteTodo,
  toggleTodo,
  setTodoError,
  updateTodo
} from "@/redux/reducers/todoReducer";
import { useEffect, useState , memo } from "react";

const AllTodos = () => {
  let timer: ReturnType<typeof setTimeout>;

    // error message
  const [errorMsg, setErrorMsg] = useState<string>("");

  // store edit todo
  const [editTodo , setEditTodo] = useState<{id:string , text:string} | null>(null)

  // dispatch actions
  const dispatch = useDispatch();

  // getting todo from redux store
  const { todo, error } = useSelector(
    (state: { todoState: TodoState }) => state?.todoState
  );
  const { message, time } = error;

  console.log("ERROR" , message)



  // toggle todo logic
  const handleTodo = (id: string) => {
    dispatch(toggleTodo(id));
  };

  // delete item logic
  const handleDelete = (id: string, completed: boolean) => {
    if (completed) {
      dispatch(deleteTodo(id));
      setErrorMsg('')
    } else {
      dispatch(setTodoError("Please Select a todo first"));
    }
  };


  const handleEdit = (todo:{id:string , text:string}|string) =>{
    if(todo){
     dispatch(updateTodo(todo))
    }

     setEditTodo(null)

  }



  useEffect(() => {
    if(!message) return
    setErrorMsg(message ? message : '');

    timer = setTimeout(() => {
      setErrorMsg('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [time]);


  return (
    <>
      <div className="w-full h-auto ">
        {errorMsg && (
          <p className="text-red-600 tracking-wide text-[17px] font-semibold pl-4 pb-2">
            {errorMsg}
          </p>
        )}

        {todo?.map((items) => {
          const isEditing = items.id == editTodo?.id
          const isActive = Boolean(editTodo)
          return (
            <div
              key={items.id}
              className="w-full flex justify-between items-center"
            >
              <div className={`${items.id == editTodo?.id ? 'w-full pr-3' : 'w-auto'} flex items-center gap-x-3 pl-2 py-5`}>
                <input
                  className="
                font-poppins
                pl-4 
               w-5 h-5
              rounded-[50%]
              accent-bg-button 
              border-2 border-gray-400 cursor-pointer"
                  checked={items.completed}
                  onChange={() => handleTodo(items.id)}
                  type="checkbox"
                  disabled={isEditing ? true : false}
                />

                { 
                isEditing ? (
                <input
                className="border-b-2 caret-black  border-black focus:outline-none pl-1 pr-3 py-1  font-poppins text-[18px] w-full"
                value={editTodo.text}
                onChange={(e) =>{
                  
                setEditTodo({ id: items.id, text: e.target.value })
    

                }
                }
                autoFocus
              />
                ) :
               ( <p
                  className={`cursor-pointer ${
                    items.completed ? "line-through" : ""
                  }`}
                >
                  {items.text}
                </p>
                )
                 }
                 
              </div>


              <div className="flex gap-x-4">
                { isEditing ? (
                  <>
                  <FaCheck  onClick={()=>handleEdit(editTodo)} fontSize={22} color={"#70e000"} />
                  <FaTimes onClick={()=>handleEdit('')}  fontSize={22} color={"#c1121f"}/>
                    </>
             
                ) : (    
                  <FaEdit className="cursor-pointer" 
                  onClick={(e)=>{
                    if(!isActive){
                     setEditTodo({id:items.id , text:items.text})
                    }else{
                      dispatch(setTodoError('Please Edit the todo first'))
                    } 
                  }} 
                  fontSize={22} 
                  color={"#FF5945"} />
                )
                    }
                <FaTrash
                className={`${ isEditing ? 'hidden' : 'inline-block'} cursor-pointer`}
                  onClick={() => handleDelete(items.id, items.completed)}
                  fontSize={22}
                  color={"#FF5945"}
                />
              </div>


            </div>
          );
        })}
      </div>
    </>
  );
};

export default memo(AllTodos);
