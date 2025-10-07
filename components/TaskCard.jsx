import { Edit2, Trash2, Check, Circle } from "lucide-react";

/**
 * TaskCard Component
 * Displays individual task with actions
 */
export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  return (
    <div
      className={`
      bg-white rounded-2xl shadow-lg p-5 hover:shadow-xl transition-all duration-200
      ${task.completed ? "opacity-75" : ""}
    `}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox Button */}
        <button
          onClick={() => onToggle(task.id)}
          className={`
            flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
            ${
              task.completed
                ? "bg-green-500 border-green-500"
                : "border-gray-300 hover:border-purple-500"
            }
          `}
          aria-label={
            task.completed ? "Mark as incomplete" : "Mark as complete"
          }
        >
          {task.completed ? (
            <Check className="w-4 h-4 text-white" />
          ) : (
            <Circle className="w-4 h-4 text-transparent" />
          )}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`
            text-lg font-semibold mb-1 transition-all
            ${task.completed ? "line-through text-gray-400" : "text-gray-800"}
          `}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              className={`
              text-sm transition-all
              ${task.completed ? "text-gray-400" : "text-gray-600"}
            `}
            >
              {task.description}
            </p>
          )}

          {/* Status Badge */}
          <div className="mt-3">
            <span
              className={`
              inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
              ${
                task.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }
            `}
            >
              {task.completed ? "✓ Completed" : "○ Active"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            aria-label="Edit task"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Delete task"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
