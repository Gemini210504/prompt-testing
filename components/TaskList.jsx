import TaskCard from "./TaskCard";
import { ListX } from "lucide-react";

/**
 * TaskList Component
 * Renders a list of task cards or empty state
 */
export default function TaskList({
  tasks,
  onEdit,
  onDelete,
  onToggle,
  filter,
}) {
  // Show empty state if no tasks
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <ListX className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No tasks found
        </h3>
        <p className="text-gray-500">
          {filter === "all"
            ? "You don't have any tasks yet. Create one to get started!"
            : `No ${filter} tasks at the moment.`}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
