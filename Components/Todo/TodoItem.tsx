import { TodoItem as TodoItemType } from "@/app/types/todo";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import { memo } from "react";
import TodoView  from "./TodoView";
import  TodoEdit  from "./TodoEdit";

interface TodoItemProps {
  item: TodoItemType;
  editTodo: { id: string; text: string } | null;
  setEditTodo: (todo: { id: string; text: string } | null) => void;
  handleTodo: (id: string) => void;
  handleDelete: (id: string, completed: boolean) => void;
  handleEdit: (todo: { id: string; text: string } | string) => void;
  dispatch: Function;
  setTodoError: Function;
}

const TodoItem =
  ({
    item,
    editTodo,
    setEditTodo,
    handleTodo,
    handleDelete,
    handleEdit,
    dispatch,
    setTodoError,
  }: TodoItemProps) => 
    {
    const isEditing = item.id === editTodo?.id;
    const isActive = Boolean(editTodo);

    return (
      <div key={item.id} className="w-full flex justify-between items-center">
        {isEditing ? (
          <TodoEdit
            item={item}
            editTodo={editTodo}
            setEditTodo={setEditTodo}
          />
        ) : (
          <TodoView item={item} handleTodo={handleTodo} />
        )}

        <div className="flex gap-x-4">
          {isEditing ? (
            <>
              <FaCheck
                onClick={() => handleEdit(editTodo)}
                fontSize={22}
                color={"#70e000"}
                className="cursor-pointer"
              />
              <FaTimes
                onClick={() => handleEdit("")}
                fontSize={22}
                color={"#c1121f"}
                className="cursor-pointer"
              />
            </>
          ) : (
            <FaEdit
              className="cursor-pointer"
              onClick={(e) => {
                if (!isActive) {
                  setEditTodo({ id: item.id, text: item.text });
                } else {
                  dispatch(setTodoError("Please Edit the todo first"));
                }
              }}
              fontSize={22}
              color={"#FF5945"}
            />
          )}
          <FaTrash
            className={`${isEditing ? "hidden" : "inline-block"} cursor-pointer`}
            onClick={() => handleDelete(item.id, item.completed)}
            fontSize={22}
            color={"#FF5945"}
          />
        </div>
      </div>
    );
  }



export default memo(TodoItem)