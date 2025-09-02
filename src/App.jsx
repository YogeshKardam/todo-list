import React, {useContext, useEffect, useState} from 'react'

import { TodoProvider } from './contexts'
import { useTodo } from './contexts/todoContext';
import { TodoForm } from './components';
function App() {
    const [todos, setTodos] = useState([]);
    const [editableId, setEditableId] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const addTodo = (todo) => {
        if (todo) {
        setTodos((prev) => [...prev,{ id: Date.now(), todo, completed: false }]);
        }else {
            alert("Please enter a todo item");
        }
    };
    const updateTodo = (id, updatedTodo) => {
        setTodos((prev) => prev.map((todo) =>
            todo.id === id ? { ...todo, todo: updatedTodo } : todo))
    }
    const removeTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    const toggleTodo = (id) => {
        setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    };

    useEffect(() => {
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
            setTodos(JSON.parse(storedTodos));
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('todos', JSON.stringify(todos));
        }
    }, [todos, isLoaded]);
    

    

  return (
    <TodoProvider value={{ todos, updateTodo, addTodo, removeTodo, toggleTodo }}>
        <div className="bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold text-center pt-10">
                Todo App with React Js
            </h1>
            <TodoForm />
            <div className="max-w-md mx-auto mt-10">
                {   
                    todos.map((todo) => (
                        <div key={todo.id} className="bg-white p-4 rounded-lg shadow-lg mb-4">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={todo.completed}
                                        onChange={() => toggleTodo(todo.id)}
                                        className="mr-2"
                                    />
                                    <input
                                        key={todo.id}
                                        type="text"
                                        value={todo.todo}
                                        disabled={editableId !== todo.id}
                                        onChange={(e) => updateTodo(todo.id, e.target.value)}
                                        className={`rounded p-2 w-full ${editableId === todo.id ? "bg-gray-200 border" : ''} ${todo.completed ? 'line-through' : ''}`}
                                    />
                                        
                                    
                                </div>
                                <div>
                                    <button                                       
                                        className="bg-blue-500 text-white px-2 py-1 rounded mr-2 hover:bg-blue-600 transition duration-200"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            if (editableId === todo.id) {
                                                setEditableId(null); // Save and exit edit mode
                                            } else {
                                                setEditableId(todo.id); // Enter edit mode for this todo
                                            }
                                        }}
                                    >
                                        {editableId === todo.id ? 'Save' : 'Edit'}
                                    </button>
                                    <button
                                        onClick={() => removeTodo(todo.id)}
                                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition duration-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
            
    </TodoProvider>
  )
}

export default App