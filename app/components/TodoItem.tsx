"use client"

import React, { useState } from 'react'
import { Todo } from '@/types/Todo'

interface TodoItemsProps {
   todo: Todo,
   onToggle: (id : number) => void,
   onDelete: (id : number) => void,
   onEdit: (id: number,newText: string) => void,
   setEditingId: (id: number | null) => void,
   isEditing: boolean,
}

const TodoItem = ({todo,onToggle,onDelete,isEditing,setEditingId,onEdit} : TodoItemsProps) => {
  const [editText,setEditTeks] = useState(todo.text);

  const handleSave = () => {
    if(editText.trim() === "")  return
    onEdit(todo.id,editText)
  }
  return (
    <div className='flex justify-between items-center gap-2 p-2 bg-gray-100 rounded-md'>
      {isEditing ? (
         <input type="text" value={editText} className='flex-1 p-1 border-2 rounded-xl border-gray-100' 
          onChange={(e) => setEditTeks(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
         />
      ) : (
        <span onClick={() => onToggle(todo.id)}
         className={`cursor-pointer flex-1 ${todo.completed ? 'line-through text-blue-300' : ''}`}>
          {todo.text}
         </span>
      )}

      <div className='flex gap-3'>
       {isEditing ? (
         <button onClick={handleSave} className='p-3 rounded-xl bg-gray-500'>
            Save
         </button>
       ) : (
         <button onClick={() => setEditingId(todo.id) } className='p-3 rounded-xl bg-gray-500'>
             Edit
         </button>
       )}
       <button onClick={() => onDelete(todo.id)} className='p-3 rounded-xl bg-gary-500'>
           X
       </button>
      </div>
    </div>
  )
}

export default TodoItem
