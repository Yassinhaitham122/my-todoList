import React, { useRef, useState } from "react";
import "../App.css";

export default function TodoContainer() {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef();

  // دالة الإضافة
  const handleAddTodo = () => {
    const text = inputRef.current.value;
    if (!text.trim()) return;

    const newItem = { text, completed: false };
    setTodos([...todos, newItem]);
    inputRef.current.value = "";
  };

  // دالة عند الضغط على العنصر
  const handleItemDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="todocontainer">
      <h2>To-Do List</h2>
      <ul>
        {todos.map((item, index) => (
          <li
            key={index}
            onClick={() => handleItemDone(index)}
            className={item.completed ? "completed" : ""}
          >
            {item.text}
          </li>
        ))}
      </ul>

      <input ref={inputRef} placeholder="Enter item..." />
      <button onClick={handleAddTodo}>Add</button>
    </div>
  );
}
