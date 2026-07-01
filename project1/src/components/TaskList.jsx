import React from "react";

const TaskList = ({ tasks, onToggle, onDelete }) => {
  const formatExecutionTime = (task) => {
    if (!task.isCompleted || !task.createdAt || !task.completedAt) {
      return "Pending";
    }

    const diffMs =
      new Date(task.completedAt).getTime() - new Date(task.createdAt).getTime();
    const diffMinutes = Math.max(0, Math.round(diffMs / 60000));

    if (diffMinutes < 1) {
      return "Completed now";
    }

    return `${diffMinutes} min`;
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-xl">
        <p className="text-slate-400 text-sm">
          No tasks added yet. Start tracking your progress!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`flex items-center justify-between p-3.5 border rounded-xl transition-all duration-200 ${
            task.isCompleted
              ? "bg-slate-50 border-slate-100 opacity-50 line-through text-slate-400"
              : "bg-white border-slate-200 text-slate-700 shadow-sm hover:border-slate-300"
          }`}
        >
          <div
            className="flex items-center gap-3 flex-1 cursor-pointer select-none"
            onClick={() => onToggle(task.id)}
          >
            <input
              type="checkbox"
              checked={task.isCompleted}
              readOnly
              className="accent-emerald-500 w-4 h-4 rounded cursor-pointer"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium transition-all">
                {task.title}
              </span>
              <span className="text-[11px] text-slate-400">
                {task.time ? `Time: ${task.time}` : "No time set"}
              </span>
              <span className="text-[11px] text-slate-400">
                {formatExecutionTime(task)}
              </span>
            </div>
          </div>

          <button
            onClick={() => onDelete(task.id)}
            className="text-slate-400 hover:text-rose-500 font-semibold text-xs transition-colors px-2 py-1 rounded-lg hover:bg-rose-50"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
