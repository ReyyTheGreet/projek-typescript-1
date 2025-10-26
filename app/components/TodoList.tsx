import TodoItem from "./TodoItem"
import { Todo } from "@/types/todo"

interface TodoListProps {
    todos: Todo[],
    onToggle: (id: number) => void,
    onDelete: (id: number) => void,
}

const TodoList = ({todos,onToggle,onDelete} : TodoListProps) => {

    if(todos.length === 0) 
      return <p className="font-bold text-2xl text-red-500">not todos yet</p>
    

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem 
         key={todo.id}
         onDelete={onDelete}
         onToggle={onToggle}
         todo={todo}
        />
      ))}
    </div>
  )
}

export default TodoList
