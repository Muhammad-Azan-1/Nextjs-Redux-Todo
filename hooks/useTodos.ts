"use client";
import { useSelector, useDispatch } from "react-redux";
import { TodoState } from "@/app/types/todo";
import {
  deleteTodo,
  toggleTodo,
  setTodoError,
  updateTodo,
} from "@/redux/reducers/todoReducer";
import { useEffect, useState } from "react";

export const useTodos = () => {
  let timer: ReturnType<typeof setTimeout>;

  // error message
  const [errorMsg, setErrorMsg] = useState<string>("");

  // store edit todo
  const [editTodo, setEditTodo] = useState<{ id: string; text: string } | null>(
    null
  );

  // dispatch actions
  const dispatch = useDispatch();

  // getting todo from redux store
  const { todo, error } = useSelector(
    (state: { todoState: TodoState }) => state?.todoState
  );
  const { message, time } = error;

  // toggle todo logic
  const handleTodo = (id: string) => {
    dispatch(toggleTodo(id));
  };

  // delete item logic
  const handleDelete = (id: string, completed: boolean) => {
    if (completed) {
      dispatch(deleteTodo(id));
      setErrorMsg("");
    } else {
      dispatch(setTodoError("Please Select a todo first"));
    }
  };

  const handleEdit = (todo: { id: string; text: string } | string) => {
    if (todo) {
      dispatch(updateTodo(todo));
    }

    setEditTodo(null);
  };

  useEffect(() => {
    if (!message) return;
    setErrorMsg(message ? message : "");

    timer = setTimeout(() => {
      setErrorMsg("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [time]);

  return {
    todo,
    errorMsg,
    editTodo,
    setEditTodo,
    handleTodo,
    handleDelete,
    handleEdit,
    dispatch,
    setTodoError
  };
};
