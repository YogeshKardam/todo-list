import React, { use } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
  const [todo, setTodo] = React.useState("");
  const { addTodo } = useTodo();
  return (
    <div className="mt-5 bg-white p-6 rounded-lg shadow-lg w-full max-w-md mx-auto">
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Add a new task"
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition duration-200"
          onClick={(e) => {
            e.preventDefault();
            addTodo(todo);
            setTodo(""); // Clear the input field after adding the todo
          }}
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TodoForm;
