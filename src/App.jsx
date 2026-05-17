import { useState } from "react";

function App() {
  const [categories, setCategories] = useState(["Work", "Study"]);

  const [tasks, setTasks] = useState([
    { title: "Finish homework", category: "Study" },
    { title: "Meeting", category: "Work" },
  ]);

  const [categoryInput, setCategoryInput] = useState("");
  const [taskInput, setTaskInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Work");

  const [editCategoryIndex, setEditCategoryIndex] = useState(null);
  const [editTaskIndex, setEditTaskIndex] = useState(null);

  const addOrUpdateCategory = () => {
    if (categoryInput.trim() === "") return;

    if (editCategoryIndex !== null) {
      const updatedCategories = [...categories];
      const oldCategory = updatedCategories[editCategoryIndex];

      updatedCategories[editCategoryIndex] = categoryInput;

      const updatedTasks = tasks.map((task) =>
        task.category === oldCategory
          ? { ...task, category: categoryInput }
          : task
      );

      setCategories(updatedCategories);
      setTasks(updatedTasks);
      setEditCategoryIndex(null);
    } else {
      setCategories([...categories, categoryInput]);
    }

    setCategoryInput("");
  };

  const editCategory = (index) => {
    setCategoryInput(categories[index]);
    setEditCategoryIndex(index);
  };

  const deleteCategory = (index) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const addOrUpdateTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      title: taskInput,
      category: selectedCategory,
    };

    if (editTaskIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editTaskIndex] = newTask;
      setTasks(updatedTasks);
      setEditTaskIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setTaskInput("");
    setSelectedCategory(categories[0] || "");
  };

  const editTask = (index) => {
    setTaskInput(tasks[index].title);
    setSelectedCategory(tasks[index].category);
    setEditTaskIndex(index);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "700px",
        margin: "0 auto",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Task Organizer</h1>

      <div
        style={{
          backgroundColor: "#1e1e1e",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      >
        <h2>Categories</h2>

        <input
          type="text"
          placeholder="Category name"
          value={categoryInput}
          onChange={(e) => setCategoryInput(e.target.value)}
          style={{
            padding: "8px",
            marginRight: "10px",
            width: "200px",
          }}
        />

        <button onClick={addOrUpdateCategory}>
          {editCategoryIndex !== null ? "Update Category" : "Add Category"}
        </button>

        <ul style={{ marginTop: "20px" }}>
          {categories.map((category, index) => (
            <li key={index} style={{ marginBottom: "10px" }}>
              {category}

              <button
                onClick={() => editCategory(index)}
                style={{ marginLeft: "10px" }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteCategory(index)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div
        style={{
          backgroundColor: "#1e1e1e",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Tasks</h2>

        <input
          type="text"
          placeholder="Task title"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          style={{
            padding: "8px",
            marginRight: "10px",
            width: "200px",
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "8px",
            marginRight: "10px",
          }}
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button onClick={addOrUpdateTask}>
          {editTaskIndex !== null ? "Update Task" : "Add Task"}
        </button>

        <ul style={{ marginTop: "20px" }}>
          {tasks.map((task, index) => (
            <li key={index} style={{ marginBottom: "10px" }}>
              {task.title} — {task.category}

              <button
                onClick={() => editTask(index)}
                style={{ marginLeft: "10px" }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(index)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;