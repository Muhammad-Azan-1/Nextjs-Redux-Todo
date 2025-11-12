"use client";
import { TodoItem as TodoItemType } from "@/app/types/todo";
import { memo } from "react";

interface TodoViewProps {
  item: TodoItemType;
  handleTodo: (id: string) => void;
}

export const 
TodoView = memo(({ item, handleTodo }: TodoViewProps) => {
  return (
    <div className="w-auto flex items-center gap-x-3 pl-2 py-5">
      <input
        className="
          font-poppins
          pl-4 
          w-5 h-5
          rounded-[50%]
          accent-bg-button 
          border-2 border-gray-400 cursor-pointer"
        checked={item.completed}
        onChange={() => handleTodo(item.id)}
        type="checkbox"
      />
      <p className={`cursor-pointer ${item.completed ? "line-through" : ""}`}>
        {item.text}
      </p>
    </div>
  );
});

TodoView.displayName = 'TodoView';
