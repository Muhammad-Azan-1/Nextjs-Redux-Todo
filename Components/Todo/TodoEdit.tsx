"use client";
import { TodoItem as TodoItemType } from "@/app/types/todo";
import { memo } from "react";

interface TodoEditProps {
  item: TodoItemType;
  editTodo: { id: string; text: string } | null;
  setEditTodo: (todo: { id: string; text: string } | null) => void;
}

export const TodoEdit = memo(
  ({ item, editTodo, setEditTodo }: TodoEditProps) => {
    return (
      <div className="w-full pr-3 flex items-center gap-x-3 pl-2 py-5">
        <input
          className="border-b-2 caret-black  border-black focus:outline-none pl-1 pr-3 py-1  font-poppins text-[18px] w-full"
          value={editTodo?.text || ""}
          onChange={(e) => {
            setEditTodo({ id: item.id, text: e.target.value });
          }}
          autoFocus
        />
      </div>
    );
  }
);

TodoEdit.displayName = 'TodoEdit';
