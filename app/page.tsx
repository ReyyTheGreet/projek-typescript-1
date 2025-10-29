"use client"

import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { Todo } from "@/types/Todo";
import { useState } from "react";

export default function Home() {
  const [todos,setTodos] = useState<Todo[]>([]);
  const [editingId,setEditingId] = useState<number | null>(null)

  const handleAdd = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos((prev) => [...prev,newTodo])
  }
  const handleToggle = (id:number) => {
     setTodos((prev) => prev.map((todo) => todo.id === id ? {...todo,completed:!todo.completed} : todo))
  }
  const handleDelete = (id:number) => {
     setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }
  const handleEdit = (id: number,newText: string) => {
     setTodos((prev) => prev.map((todo) => (todo.id === id ? {...todo,text:newText} : todo)) 
    )
    setEditingId(null)
  }
    return (
    <div className="p-2 relative top-40 flex justify-center items-center">
      <div className="p-8 border-2 shadow-2xl border-[aqua] bg-[aqua]">
        <h1 className="font-bold text-2xl text-center">Type List</h1>
        <TodoInput onAdd={handleAdd} />
        <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} editingId={editingId} setEditingId={setEditingId}/>
      </div>
    </div>
  );
}
