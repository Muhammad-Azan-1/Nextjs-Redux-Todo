"use client";
import { useTodos } from "@/hooks/useTodos";
import { memo } from "react";
import { TodoItem } from "./TodoItem";

export const TodoList = memo(() => {
  const { todo, errorMsg, editTodo, setEditTodo, handleTodo, handleDelete, handleEdit, dispatch, setTodoError } = useTodos();

  return (
    <>
      <div className="w-full h-auto ">
        {errorMsg && (
          <p className="text-red-600 tracking-wide text-[17px] font-semibold pl-4 pb-2">
            {errorMsg}
          </p>
        )}

        {todo?.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            editTodo={editTodo}
            setEditTodo={setEditTodo}
            handleTodo={handleTodo}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            dispatch={dispatch}
            setTodoError={setTodoError}
          />
        ))}
      </div>
    </>
  );
});

TodoList.displayName = 'TodoList';
