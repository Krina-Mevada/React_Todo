import "./todo.css";
import { useState } from "react";
import { TodoTimeDate } from "./TodoTimeDate";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { addDataToLS, getDataFromLS } from "./localStorageHandle";

export const Todo = () => {
  const [task, setTask] = useState(() => getDataFromLS());

  // css style objects for clear all tasks button

  const clearTasksBtnCenter = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const clearTasksBtn = {
    borderRadius: "0px",
    backgroundColor: "",
    marginTop: "2rem",
  };

  // delete or complete specific task functionality

  const handleCompleteTask = (target) => {
    const newTask = task.map((curEle) => {
      if (curEle.content === target) {
        return { ...curEle, checked: !curEle.checked };
      } else {
        return curEle;
      }
    });

    setTask(newTask);
  };

  const handleDeleteTask = (target) => {
    const newTask = task.filter((cur) => cur.content !== target);
    setTask(newTask);
  };

  // this handles form submission

  const handleFormSubmit = (inputVal) => {
    const { id, content, checked } = inputVal;
    if (!content) return;
    const isInclude = task.find((curEle) => curEle.content === content);
    if (isInclude) return;
    setTask((prev) => [...prev, { id, content, checked }]);
  };

  // it adds task list data to local storage
  addDataToLS(task);

  return (
    <section className="todo-app">
      <header>
        <h1 className="todo-title">Todo List</h1>
        <TodoTimeDate />
      </header>

      {/* form submit section includes task input and submit btn */}

      <TodoForm handleFormSubmit={handleFormSubmit} />

      {/*display all tasks */}

      <section>
        <ul className="todo-list">
          {task.map((curEle) => {
            return (
              <TodoList
                curEle={curEle.content}
                key={curEle.id}
                checked={curEle.checked}
                onDeleteTask={handleDeleteTask}
                onCompleteTask={handleCompleteTask}
              />
            );
          })}
        </ul>
      </section>

      {/* clear all task btn */}

      <section style={clearTasksBtnCenter}>
        <button
          className="todo-btn"
          style={clearTasksBtn}
          onClick={() => setTask([])}
        >
          Clear Tasks
        </button>
      </section>
    </section>
  );
};
