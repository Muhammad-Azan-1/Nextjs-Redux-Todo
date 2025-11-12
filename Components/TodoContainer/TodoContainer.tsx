"use client"

import StoreProvider from "@/Components/StoreProvider/StoreProvider";
import AddTodo from "@/Components/AddTodo/AddTodo";
import AllTodos from "@/Components/AllTodos/AllTodos";

const TodoContainer = () => {
    return (
        <StoreProvider>
            <div className="w-full mt-10">
                <AddTodo/>
            </div>
            <div className="w-full mt-5">
                <AllTodos/>
            </div>
        </StoreProvider>
    )
}

export default TodoContainer;