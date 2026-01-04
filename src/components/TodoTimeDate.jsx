import { useEffect, useState } from "react";

export const TodoTimeDate = () => {
  const [dateTime, setDateTime] = useState("");

  // generate a current time and date data

  useEffect(() => {
    const intId = setInterval(() => {
      const now = new Date();
      const date = now.toLocaleDateString();
      const time = now.toLocaleTimeString();
      setDateTime(`${date} - ${time}`);
    }, 1000);

    return () => clearInterval(intId);
  }, []);

  return <h1 className="todo-time">{dateTime}</h1>;
};
