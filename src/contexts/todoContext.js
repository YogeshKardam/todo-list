import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: "Learn React",
            completed: false
        }
    ],
    isTodoEditable: false,
    updateTodo: () => {},
    addTodo: () => {},
    removeTodo: () => {},
    toggleTodo: () => {},
});

export const useTodo = () => useContext(TodoContext);

export const TodoProvider = TodoContext.Provider;
