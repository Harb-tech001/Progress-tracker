import React, { useState, useEffect } from "react";
import Login from "./login/login";
import Signup from "./login/signup";
import ProgressBar from "./components/ProgressBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const App = () => {
  const [currentPage, setCurrentPage] = useState("signup");
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    return savedUser || "";
  });
  const [tasks, setTasks] = useState([]);

  const getTasksKey = (username) =>
    username ? `progress-tasks-${username}` : "progress-tasks";

  useEffect(() => {
    if (!loggedInUser) {
      setTasks([]);
      return;
    }

    const savedTasks = localStorage.getItem(getTasksKey(loggedInUser));
    setTasks(savedTasks ? JSON.parse(savedTasks) : []);
  }, [loggedInUser]);

  useEffect(() => {
    if (!loggedInUser) return;

    localStorage.setItem(getTasksKey(loggedInUser), JSON.stringify(tasks));
  }, [tasks, loggedInUser]);

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem("loggedInUser", loggedInUser);
    } else {
      localStorage.removeItem("loggedInUser");
    }
  }, [loggedInUser]);

  const totalTasks = tasks.length;
  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  const completedDurations = tasks
    .filter((task) => task.isCompleted && task.createdAt && task.completedAt)
    .map((task) => {
      const diffMs =
        new Date(task.completedAt).getTime() -
        new Date(task.createdAt).getTime();
      return Math.max(0, Math.round(diffMs / 60000));
    });

  const totalExecutionMinutes = completedDurations.reduce(
    (sum, duration) => sum + duration,
    0,
  );
  const averageExecutionMinutes = completedDurations.length
    ? Math.round(totalExecutionMinutes / completedDurations.length)
    : 0;

  const addTask = (title, taskTime) => {
    const now = new Date().toISOString();
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Date.now(),
        title,
        time: taskTime || null,
        isCompleted: false,
        createdAt: now,
        completedAt: null,
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== id) return task;

        const isNowCompleted = !task.isCompleted;

        return {
          ...task,
          isCompleted: isNowCompleted,
          completedAt: isNowCompleted ? new Date().toISOString() : null,
        };
      }),
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleShowSignup = () => setCurrentPage("signup");
  const handleShowLogin = () => setCurrentPage("login");
  const handleLoginSuccess = (username) => {
    setLoggedInUser(username);
    setCurrentPage("dashboard");
  };
  const handleLogout = () => {
    setCurrentPage("signup");
    setLoggedInUser("");
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      {currentPage === "signup" ? (
        <Signup onSignupSuccess={handleShowLogin} />
      ) : currentPage === "login" ? (
        <Login
          onSwitchToSignup={handleShowSignup}
          onLoginSuccess={handleLoginSuccess}
        />
      ) : (
        <div className="min-h-screen bg-linear-to-tr from-slate-100 to-indigo-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Welcome back
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  {loggedInUser || "User"}
                </h2>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-sm font-semibold text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition"
              >
                Logout
              </button>
            </div>

            <div className="mb-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Progress</span>
                <span>{percentage}%</span>
              </div>
              <div className="flex justify-between mt-1">
                <span>Execution analysis</span>
                <span>{averageExecutionMinutes} min avg</span>
              </div>
            </div>

            <ProgressBar tasks={tasks} />
            <TaskForm onAddTask={addTask} />
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          </div>
        </div>
      )}
    </main>
  );
};

export default App;
