import React, { useCallback, useEffect, useRef, useState } from "react";

const Todo = () => {
  const [text, setText] = useState("");
  const inputRef = useRef();
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addHandler = useCallback(() => {
    if (text === "") return;
    setTodos((prevTodos) => [...prevTodos, text]);
    setText("");
  }, [text]);

  const removeHanlder = useCallback(
    (todoToRemove) => {
      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo !== todoToRemove)
      );
    },
    [todos]
  );

  return (
    <div>
      <h1>Todo List:</h1>
      <hr />
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addHandler}>Add Task</button>

      <ul>
        {todos.map((todo, index) => {
          return (
            <li key={index}>
              {todo}
              <button
                onClick={() => {
                  removeHanlder(todo);
                }}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Todo;
