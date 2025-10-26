"use client"

import React from 'react'
import { Todo } from '@/types/todo'

interface TodoItemsProps {
   todo: Todo,
   onToggle: (id : number) => void,
   onDelete: (id : number) => void,
}

const TodoItem = ({todo,onToggle,onDelete} : TodoItemsProps) => {
  return (
    <div className='flex justify-between items-center mt-5'>
      <span onClick={() => onToggle(todo.id)} className={`cursor-pointer ${todo.completed ? 'line-through text-blue-300' : ''}`}>{todo.text}</span>
      <button className='p-3 rounded-xl bg-[#333333] text-white ' onClick={() => onDelete(todo.id)}>X</button>
    </div>
  )
}

export default TodoItem
