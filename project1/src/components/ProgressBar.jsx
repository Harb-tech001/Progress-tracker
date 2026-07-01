import React from "react";

const ProgressBar = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
      <div className="flex justify-between text-sm font-bold text-slate-600 mb-2">
        <span>Project Completion</span>
        <span className="text-indigo-600">
          {completedCount}/{totalTasks} ({percentage}%)
        </span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-3.5 overflow-hidden shadow-inner">
        <div
          className="bg-linear-to-r from-emerald-400 to-teal-500 h-full transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
