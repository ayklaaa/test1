import React, { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../api/tasks";
import "../App.css";

const STATUS_NAMES = {
  pending: "В ожидании",
  in_progress: "В процессе",
  done: "Выполнено",
};

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");

  const loadTasks = async () => {
    const data = await fetchTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    await createTask({ title });
    setTitle("");
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  const handleFieldChange = async (id, field, value) => {
    await updateTask(id, { [field]: value });
    loadTasks();
  };

  const handleStatusChange = async (id, status) => {
    await updateTask(id, { status });
    loadTasks();
  };

  const filteredTasks = filter
    ? tasks.filter((t) => t.status === filter)
    : tasks;

  return (
    <div className="app">
      <h1>Список задач</h1>

      {/* Форма добавления */}
      <div className="task-form">
        <input
          value={title}
          placeholder="Название задачи"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>

      {/* Фильтр */}
      <div className="filter-bar">
        <button
          className={filter === "" ? "active" : ""}
          onClick={() => setFilter("")}
        >
          Все
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          В ожидании
        </button>
        <button
          className={filter === "in_progress" ? "active" : ""}
          onClick={() => setFilter("in_progress")}
        >
          В процессе
        </button>
        <button
          className={filter === "done" ? "active" : ""}
          onClick={() => setFilter("done")}
        >
          Выполнено
        </button>
      </div>

      {/* Список задач */}
      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task.id} className="task-form">
            <input
              value={task.title}
              onChange={(e) =>
                handleFieldChange(task.id, "title", e.target.value)
              }
            />
            <input
              value={task.description || ""}
              placeholder="Описание"
              onChange={(e) =>
                handleFieldChange(task.id, "description", e.target.value)
              }
            />

            <div className="meta">
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
              >
                <option value="pending">В ожидании</option>
                <option value="in_progress">В процессе</option>
                <option value="done">Выполнено</option>
              </select>

              <div className="buttons">
                <button
                  className="delete"
                  onClick={() => handleDelete(task.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
