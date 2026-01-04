import { useState } from "react";

export const TodoForm = ({ handleFormSubmit }) => {
  const [inputVal, setInputVal] = useState({});

  const handleForm = (event) => {
    event.preventDefault();
    handleFormSubmit(inputVal);
    setInputVal({ id: "", content: "", checked: false });
  };

  return (
    <section>
      <form onSubmit={handleForm} className="todo-input-section">
        <input
          type="text"
          placeholder="Enter Your Task..."
          className="todo-input"
          autoComplete="off"
          value={inputVal.content}
          onChange={(e) =>
            setInputVal({
              id: e.target.value,
              content: e.target.value,
              checked: false,
            })
          }
        />
        <button type="submit" className="todo-btn">
          Add Task
        </button>
      </form>
    </section>
  );
};
