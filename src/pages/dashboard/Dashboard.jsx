import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTasks,
  addTask as apiAddTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from "../../services/taskApi";

/* ------------------ helpers ------------------ */
const getInitialTheme = () => {
  return localStorage.getItem("theme") === "dark";
};

/* ------------------ component ------------------ */
export default function Dashboard() {
  const navigate = useNavigate();

  /* ---------- UI state ---------- */
  const [dark, setDark] = useState(getInitialTheme);
  const [loading, setLoading] = useState(true);

  /* ---------- task state ---------- */
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [editId, setEditId] = useState(null);

  /* ---------- search & filter ---------- */
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | pending | completed

  /* ---------- effects ---------- */
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    fetchTasks();
  }, []);

  /* ---------- API functions ---------- */
  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to load tasks", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!taskText.trim()) return;

    try {
      if (editId) {
        const res = await apiUpdateTask(editId, { text: taskText });
        setTasks(tasks.map(t => (t._id === editId ? res.data : t)));
        setEditId(null);
      } else {
        const res = await apiAddTask({ text: taskText, status: "pending" });
        setTasks([...tasks, res.data]);
      }
      setTaskText("");
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    const res = await apiUpdateTask(task._id, { status: newStatus });
    setTasks(tasks.map(t => (t._id === task._id ? res.data : t)));
  };

  const deleteTask = async (id) => {
    await apiDeleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  /* ---------- derived data ---------- */
  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "all" || t.status === filter)
  );

  /* ------------------ UI ------------------ */
  return (
  <div className={dark ? "dark" : ""}>
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition">

      {/* -------- Header -------- */}
      <header className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
          Task Manager
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => setDark(prev => !prev)}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      {/* -------- Main Content -------- */}
      <main className="max-w-4xl mx-auto p-6">

        {/* Add / Edit Task */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 dark:text-white">
            {editId ? "Edit Task" : "Add New Task"}
          </h2>

          <div className="flex gap-3">
            <input
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder="Enter task..."
              className="flex-1 p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={handleAddOrUpdate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-lg"
            >
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-2 border rounded dark:bg-gray-700 dark:text-white"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Task List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 dark:text-white">
            Your Tasks
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-gray-500">No tasks found.</p>
          ) : (
            <ul className="space-y-3">
              {filteredTasks.map(task => (
                <li
                  key={task._id}
                  className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border flex justify-between items-center"
                >
                  <span
                    className={`dark:text-white ${
                      task.status === "completed"
                        ? "line-through text-gray-400"
                        : ""
                    }`}
                  >
                    {task.text}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleStatus(task)}
                      className="text-green-500 hover:underline"
                    >
                      {task.status === "pending" ? "Done" : "Undo"}
                    </button>

                    <button
                      onClick={() => {
                        setEditId(task._id);
                        setTaskText(task.text);
                      }}
                      className="text-blue-500 hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </main>
    </div>
  </div>
);

}
