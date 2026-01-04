# 📝 React Todo App

A simple and aesthetic **Todo App built with React** that helps you manage your daily tasks efficiently.  
The app supports adding, completing, deleting, and clearing tasks, along with displaying the **current date and time**.

---

## ✨ Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- ❌ Delete individual tasks
- 🧹 Clear all tasks at once
- ⏰ Live current date & time display
- 💾 Persistent data using **Local Storage**
- 🎨 Clean and aesthetic UI

---

## 🛠️ Built With

- **React.js**
- **JavaScript (ES6+)**
- **CSS**
- **Local Storage API**

---

## 📂 Project Structure

src/
│── components/
│ ├── localStorageHandle.jsx
│ ├── todo.css
│ ├── Todo.jsx
│ ├── TodoForm.jsx
│ ├── TodoList.jsx
│ ├── TodoTimeDate.jsx
│
│── App.jsx
│── main.jsx

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/react-todo-app.git

```

cd react-todo-app
npm install
npm run dev
http://localhost:5173

🧠 How It Works

-Tasks are stored in localStorage, so they persist even after refreshing the page.
-React useState is used for state management.
-React useEffect is used to sync tasks with localStorage.
-A separate component handles real-time date and clock updates.

👤 Author
Krina Mevada
Developer
