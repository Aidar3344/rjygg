
import React, { useState } from "react";
import "./App.css";

const initialTasks = [
  {
    id: 1,
    title: "Купить хлеб",
    description: "купить белый хлеб 2 штуки, среднего размера, чтобы были не сгоревшие ....",
    priority: "High",
  },
  {
    id: 2,
    title: "Выполнить дз",
    description: "выполнить домашнее задание четко по дедлайну и по указанному условию ....",
    priority: "Normal",
  },
  {
    id: 3,
    title: "Сделать уборку",
    description: "помыть полы, постирать одежду, вытереть пыль ....",
    priority: "Middle",
  },
  {
    id: 4,
    title: "Приготовить обед",
    description: "приготовить вкусный обэд",
    priority: "Normal",
  },
  {
    id: 5,
    title: "Купить хлеб",
    description: "купить белый хлеб 2 штуки, среднего размера, чтобы были не сгоревшие ....",
    priority: "High",
  },
  {
    id: 6,
    title: "Выполнить дз",
    description: "выполнить домашнее задание четко по дедлайну и по указанному условию ....",
    priority: "Normal",
  },
  {
    id: 7,
    title: "Сделать уборку",
    description: "помыть полы, постирать одежду, вытереть пыль ....",
    priority: "Middle",
  },
  {
    id: 8,
    title: "Приготовить обед",
    description: "приготовить вкусный обэд",
    priority: "Normal",
  },
];

function App() {
  const [page, setPage] = useState("tasks");
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filter, setFilter] = useState("Все");
  const [showFilter, setShowFilter] = useState(false);
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");

  const [errors, setErrors] = useState({});

  const addTask = () => {
    const newErrors = {};

    if (!title.trim()) newErrors.title = true;
    if (!description.trim()) newErrors.description = true;
    if (!priority) newErrors.priority = true;

    setErrors(newErrors);

    if (Object.keys(newErrors).length) return;

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
    setPriority("");
    setErrors({});
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));

    if (selectedTask?.id === id) {
      setSelectedTask(null);
      setPage("tasks");
    }
  };

  const openTask = (task) => {
    setSelectedTask(task);
    setEditing(false);
    setPage("detail");
  };

  const saveTask = () => {
    if (!selectedTask.title.trim() ||
        !selectedTask.description.trim()) return;

    setTasks(
      tasks.map((task) =>
        task.id === selectedTask.id ? selectedTask : task
      )
    );

    setEditing(false);
  };

  const filteredTasks = tasks.filter(
    (task) => filter === "Все" || task.priority === filter
  );

  const priorityClass = (value) => {
    return value.toLowerCase();
  };

  return (
    <div className="app">

      {/* Навигация */}
      <header className="header">
        <nav>
          <button
            className={page !== "about" ? "nav-active" : ""}
            onClick={() => setPage("tasks")}
          >
            Task Manager
          </button>

          <button
            className={page === "about" ? "nav-active" : ""}
            onClick={() => setPage("about")}
          >
            О приложении
          </button>
        </nav>
      </header>

      {/* Главная страница */}
      {page === "tasks" && (
        <main className="tasks-page">

          <div className="page-links">
            <a href="#form">Задачи</a>
            <a href="#form">Форма добавления</a>
          </div>

          {/* Форма добавления */}
          <section className="add-section" id="form">

            <div className="form-field">
              <input
                placeholder="Название"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={errors.title ? "invalid" : ""}
              />
              {errors.title && <span>*Укажите название</span>}
            </div>

            <div className="form-field">
              <input
                placeholder="Описание"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={errors.description ? "invalid" : ""}
              />
              {errors.description && <span>*Укажите описание</span>}
            </div>

            <div className="form-field priority-field">
              <div className="priority-select">
                <span>Приоритет</span>

                {["Normal", "Middle", "High"].map((item) => (
                  <button
                    key={item}
                    className={`priority ${priorityClass(item)} ${
                      priority === item ? "chosen" : ""
                    }`}
                    onClick={() => {
                      setPriority(item);
                      setErrors({ ...errors, priority: false });
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {errors.priority && <span>*Укажите приоритет</span>}
            </div>

            <button className="create-button" onClick={addTask}>
              Создать задачу
            </button>

          </section>

          {/* Список задач */}
          <section className="list-section">

            <div className="list-heading">
              <h2>Список задач</h2>

              <div className="filter-wrapper">
                <button
                  className="filter-button"
                  onClick={() => setShowFilter(!showFilter)}
                >
                  Фильтры <span>⌄</span>
                </button>

                {showFilter && (
                  <div className="filter-menu">
                    {["Все", "Normal", "Middle", "High"].map((item) => (
                      <button
                        key={item}
                        onClick={() => {
                          setFilter(item);
                          setShowFilter(false);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="tasks-grid">
              {filteredTasks.map((task, index) => (
                <article className="task-card" key={task.id}>

                  <div className="task-top">
                    <div className="task-name">
                      №{index + 1} &nbsp; {task.title}
                    </div>

                    <span className={`priority ${priorityClass(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>

                  <p>{task.description}</p>

                  <div className="card-buttons">
                    <button onClick={() => openTask(task)}>
                      Открыть
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                      Удалить
                    </button>
                  </div>

                </article>
              ))}
            </div>

            {filteredTasks.length === 0 && (
              <p className="empty">Задач пока нет</p>
            )}

          </section>
        </main>
      )}

      {/* Страница о приложении */}
      {page === "about" && (
        <main className="about-page">

          <section className="about-hero">

            <div className="hero-text">
              <p>
                Наше приложение помогает организовать задачи,
                следить за прогрессом и достигать целей каждый
                день — легко, удобно и без лишнего хаоса.
              </p>

              <button
                className="go-button"
                onClick={() => setPage("tasks")}
              >
                перейти к задачам
              </button>
            </div>

            <div className="hero-image">
              <img
                src="/about.png"
                alt="Task management illustration"
              />
            </div>

          </section>

          <section className="values-section">

            <h1>Наши ценности</h1>

            <p className="values-description">
              Коротко и ясно о том, что делает наше приложение
              удобным, полезным и незаменимым для вашего
              ежедневного планирования.
            </p>

            <div className="values-grid">

              <div>
                <strong>01.</strong>
                <h3>Просто и эффективно</h3>
                <p>
                  Наше приложение объединяет удобство и мощный
                  функционал: создавайте задачи, отмечайте
                  выполненные и управляйте своим временем.
                </p>
              </div>

              <div>
                <strong>02.</strong>
                <h3>Умный трекинг</h3>
                <p>
                  Система отслеживания помогает видеть прогресс,
                  контролировать привычки и структурировать
                  день в одном месте.
                </p>
              </div>

              <div>
                <strong>03.</strong>
                <h3>Современный дизайн</h3>
                <p>
                  Интерфейс, который идеально смотрится и
                  работает на любом устройстве — понятно,
                  аккуратно и приятно для глаз.
                </p>
              </div>

              <div>
                <strong>04.</strong>
                <h3>Персональные настройки</h3>
                <p>
                  Гибкие категории, напоминания и приоритеты —
                  настройте приложение так, как удобно именно вам.
                </p>
              </div>

            </div>
          </section>
        </main>
      )}

      {/* Страница отдельной задачи */}
      {page === "detail" && selectedTask && (
        <main className="detail-page">

          <div className="detail-card">

            <button
              className="back-button"
              onClick={() => {
                setPage("tasks");
                setEditing(false);
              }}
            >
              ‹ Назад
            </button>

            <div className="detail-heading">
              {editing ? (
                <input
                  value={selectedTask.title}
                  onChange={(e) =>
                    setSelectedTask({
                      ...selectedTask,
                      title: e.target.value,
                    })
                  }
                />
              ) : (
                <span>№{selectedTask.id} &nbsp; {selectedTask.title}</span>
              )}

              <span className={`priority ${priorityClass(selectedTask.priority)}`}>
                {selectedTask.priority}
              </span>
            </div>

            {editing ? (
              <>
                <textarea
                  value={selectedTask.description}
                  onChange={(e) =>
                    setSelectedTask({
                      ...selectedTask,
                      description: e.target.value,
                    })
                  }
                />

                <div className="edit-priorities">
                  {["Normal", "Middle", "High"].map((item) => (
                    <button
                      key={item}
                      className={`priority ${priorityClass(item)}`}
                      onClick={() =>
                        setSelectedTask({
                          ...selectedTask,
                          priority: item,
                        })
                      }
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p>{selectedTask.description}</p>
            )}

            <div className="detail-actions">

              <button
                title="Удалить"
                onClick={() => deleteTask(selectedTask.id)}
              >
                ♜
              </button>

              {editing ? (
                <button title="Сохранить" onClick={saveTask}>
                  ✓
                </button>
              ) : (
                <button
                  title="Редактировать"
                  onClick={() => setEditing(true)}
                >
                  ✎
                </button>
              )}

            </div>

          </div>
        </main>
      )}

    </div>
  );
}

export default App;
