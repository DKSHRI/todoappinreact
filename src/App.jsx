import { useState, useEffect } from "react";

function App() {
  const [singleTodo, setSingleTodo] = useState({ plan: "", disc: "" });
  const [allTodos, setAllTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(allTodos));
  }, [allTodos]);

  function handleAddTodo() {
 
    setAllTodos((prevTodos) => [...prevTodos, singleTodo]);
    setSingleTodo({ plan: "", disc: "" });
  }

  function handleDelete(indexToDelete) {
    setAllTodos((prevTodos) =>
      prevTodos.filter((_, index) => index !== indexToDelete)
    );
  }

  return (
    <>
      <div>
        <h1>Todo App</h1>

        <input
          type="text"
          placeholder="What is the plan?"
          value={singleTodo.plan}
          onChange={(e) =>
            setSingleTodo((prev) => ({ ...prev, plan: e.target.value }))
          }
        />
        <br /><br />
        <input
          type="text"
          placeholder="Description"
          value={singleTodo.disc}
          onChange={(e) =>
            setSingleTodo((prev) => ({ ...prev, disc: e.target.value }))
          }
        />
        <br /><br />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      <div>
        {allTodos.map((data, index) => (
          <div key={index}>
            <p>{data.plan}</p>
            <p>{data.disc}</p>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
