"use client"

import { useState } from 'react'

interface TodoInputProps {
   onAdd: (text:string) => void;
}

const TodoInput = ({onAdd} : TodoInputProps) => {
    const [propsValue,setPropsValue] = useState<string>("");

    const handleAdd = () => {
        if(!propsValue.trim()) return;
        onAdd(propsValue)
        setPropsValue("")
    }
  return (
    <div className='flex mt-6 gap-7 items-center'>
       <input className='p-2 border-2 border-[#333333] active:outline-[#333333] active:border-[#333333]' value={propsValue} onChange={(e) => setPropsValue(e.target.value)}/>
       <button className='p-3 bg-[#333333] rounded-xl text-white' onClick={handleAdd}>On Add</button>
    </div>
  )
}

export default TodoInput
