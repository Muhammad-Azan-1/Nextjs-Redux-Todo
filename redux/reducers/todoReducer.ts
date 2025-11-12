import { createSlice , nanoid } from "@reduxjs/toolkit";
import { TodoItem, TodoState } from "@/app/types/todo";
import { act } from "react";
import { todo } from "node:test";

// this function will run whe ever the page re-fresh

const loadInitialTodo = () =>{
    let todoItems = sessionStorage.getItem("Todos")


   try {
      if(todoItems){
       return JSON.parse(todoItems)
      }
   } catch (error) {
   console.error("Failed to load todos from storage:", error);
   }

   return []
}

const initialState : TodoState  = {
    todo :loadInitialTodo(),
    error : {message : null , time: new Date().getTime()}
}


const todoSlice = createSlice({
    name : 'todo',
    initialState,
    reducers : {

        addTodo : (state , action) => {
                state.todo.push({ id : nanoid(), text : action?.payload, completed: false})
                sessionStorage.setItem("Todos",JSON.stringify(state.todo))
        },

        deleteTodo : (state , action) =>{
            state.todo = state.todo.filter((item) => item.id !== action.payload || item.completed !== true)
            sessionStorage.setItem("Todos",JSON.stringify(state.todo))
        },

        toggleTodo: (state, action) => {
            const todo = state.todo.find((item) => item.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
            sessionStorage.setItem("Todos",JSON.stringify(state.todo))
        },

        updateTodo : (state , action) =>{
            const todo = state.todo.find((items)=> items.id === action.payload.id)
            if(todo){
                todo.text = action.payload.text
            }
             sessionStorage.setItem("Todos",JSON.stringify(state.todo))
        },

        setTodoError : (state,action) =>{
            if(action.payload){
                state.error = {
                  message :  action.payload,
                  time : new Date().getTime()
                }
            }

        }
    }
})


export default todoSlice.reducer
export const {addTodo , deleteTodo, toggleTodo , setTodoError , updateTodo} = todoSlice.actions



// Session ya local storage har dafa sari previous values ko over write krdete hay jab bhe ham koi new value
// add krte hay dubara se for example

//* if we add an Array 

// sessionStorage.setItem("Todos" ,JSON.stringify(state.todo) )


// * if we again add the array with the same key "Todos" in local/session storage 
//* then all previous values "Todos" hold in storage will be over write with new one

// sessionStorage.setItem("Todos" ,JSON.stringify(state.todo))