import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const FILTER_TITLES = {
  dashboard: "My Assigned Tasks",
  "my-tasks": "My Assigned Tasks",
  new: "New Tasks",
  accepted: "Accepted Tasks",
  completed: "Completed Tasks",
  "my-history": "My History",
  failed: "Failed Tasks",
};

const TaskList = ({
  data,
  activeFilter = "dashboard",
  onAcceptTask,
  onCompleteTask,
  onFailTask,
}) => {
  const allTasks = data.tasks || [];
  const filteredTasks = allTasks
    .map((elem, originalIndex) => ({ elem, originalIndex }))
    .filter(({ elem }) => {
      if (activeFilter === "new") return elem.newTask;
      if (activeFilter === "accepted") return elem.active;
      if (activeFilter === "completed") return elem.completed;
      if (activeFilter === "my-history") return elem.completed || elem.failed;
      if (activeFilter === "failed") return elem.failed;
      return true;
    });

  const sectionTitle = FILTER_TITLES[activeFilter] || "My Assigned Tasks";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{sectionTitle}</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review your assigned tasks and update their completion status.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] shrink-0">
          {filteredTasks.length} Total Tasks
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-xl p-8 text-center text-sm text-slate-500">
          No tasks found in this view.
        </div>
      ) : (
        <div
          id="tasklist"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5"
        >
          {filteredTasks.map(({ elem, originalIndex }) => {
            if (elem.active) {
              return (
                <AcceptTask
                  key={originalIndex}
                  data={elem}
                  onComplete={() => onCompleteTask && onCompleteTask(originalIndex)}
                  onFail={() => onFailTask && onFailTask(originalIndex)}
                />
              );
            }

            if (elem.newTask) {
              return (
                <NewTask
                  key={originalIndex}
                  data={elem}
                  onAccept={() => onAcceptTask && onAcceptTask(originalIndex)}
                />
              );
            }

            if (elem.completed) {
              return <CompleteTask key={originalIndex} data={elem} />;
            }

            if (elem.failed) {
              return <FailedTask key={originalIndex} data={elem} />;
            }

            return null;
          })}
        </div>
      )}
    </div>
  );
};

export default TaskList;
