"use client";
import { memo } from "react";
import { TodoList } from "../Todo/TodoList";

const AllTodos = () => {
  return <TodoList />;
};

export default memo(AllTodos);