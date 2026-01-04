import { MdOutlineTaskAlt, MdDelete } from "react-icons/md";

export const TodoList = ({ curEle, checked, onDeleteTask, onCompleteTask }) => {
  return (
    <li className="todo-item">
      <span className={checked ? "check" : "no-check"} style={{ flex: 1 }}>
        {curEle}
      </span>
      <button
        className="todo-complete-btn "
        onClick={() => onCompleteTask(curEle)}
      >
        <MdOutlineTaskAlt />
      </button>
      <button className="todo-delete-btn" onClick={() => onDeleteTask(curEle)}>
        <MdDelete />
      </button>
    </li>
  );
};
