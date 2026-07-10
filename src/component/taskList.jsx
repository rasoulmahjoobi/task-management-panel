import { useState } from "react";
import "./taskList.css"

// ---------- آیکون‌ها ----------
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#E04A62" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 6h9" />
    <path d="M11 12h9" />
    <path d="M11 18h9" />
    <path d="M4 6l1.3 1.3L7 5.6" />
    <path d="M4 12l1.3 1.3L7 11.6" />
    <path d="M4 18l1.3 1.3L7 17.6" />
  </svg>
);

// ---------- داده اولیه ----------
const initialTasks = [
  { id: 1, title: "مطالعه مباحث ری‌اکت", completed: false },
  { id: 2, title: "تمرین پروژه تک صفحه‌ای", completed: false },
  { id: 3, title: "یادگیری Props در ری‌اکت", completed: true },
  { id: 4, title: "یادگیری useState در ری‌اکت", completed: false },
  { id: 5, title: "تمرین map و لیست‌ها", completed: false },
  { id: 6, title: "تمرین Conditional Rendering", completed: false },
];

export default function TaskListApp({ addTask }) {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="app-wrapper">
      <div className="card">
        <div className="card-header">
          <span className="header-title">لیست کارها</span>

          <button
            className="header-icon"
          >
            <ListIcon />
          </button>
        </div>

        <div className="task-list">
          {tasks.length === 0 && (
            <div className="empty-state">
              هیچ کاری وجود ندارد
            </div>
          )}

          {tasks.map((task) => (
            <div className="task-row" key={task.id}>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label="حذف کار"
              >
                <TrashIcon />
              </button>

              <div className="row-right">
                <div className="text-block">
                  <p
                    className={`task-title ${
                      task.completed ? "completed" : ""
                    }`}
                  >
                    {task.title}
                  </p>

                  <span
                    className={`badge ${
                      task.completed
                        ? "completed"
                        : "in-progress"
                    }`}
                  >
                    {task.completed
                      ? "تکمیل شده"
                      : "در حال انجام"}
                  </span>
                </div>

                <button
                  className={`checkbox-btn ${
                    task.completed ? "checked" : ""
                  }`}
                  onClick={() => toggleTask(task.id)}
                  aria-label="تغییر وضعیت"
                >
                  {task.completed && <CheckIcon />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}