  import TodoItem from "./TodoItem"
  import { Todo } from "@/types/Todo"

  interface TodoListProps {
      todos: Todo[];
      onToggle: (id: number) => void;
      onDelete: (id: number) => void;
      onEdit: (id: number,newText: string) => void;
      editingId: number | null;
      setEditingId: (id: number | null) => void;
  }

  const TodoList = ({todos,onToggle,onDelete,onEdit,editingId,setEditingId,} : TodoListProps) => {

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
          onEdit={onEdit}
          isEditing={editingId === todo.id}
          setEditingId={setEditingId}
          />
        ))}
      </div>
    )
  }

  export default TodoList
