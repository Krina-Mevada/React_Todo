const todoKey = "todoData";

export const getDataFromLS = () => {
  const localData = localStorage.getItem(todoKey);
  if (!localData) return [];
  return JSON.parse(localData);

  //   try {
  //     const localData = localStorage.getItem(todoKey);

  //     if (!localData || localData === "undefined") {
  //       return [];
  //     }

  //     const parsed = JSON.parse(localData);
  //     return Array.isArray(parsed) ? parsed : [];
  //   } catch (err) {
  //     console.error("LocalStorage parse error:", err);
  //     return [];
  //   }
};

export const addDataToLS = (task) => {
  // if (!Array.isArray(task)) return;
  localStorage.setItem(todoKey, JSON.stringify(task));
};
