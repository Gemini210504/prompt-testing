import { CheckCircle2, Plus } from "lucide-react";

/**
 * Header Component
 * Displays the app title and add task button
 */
export default function Header({ onAddTask, taskCount }) {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between">
        {/* App Title */}
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl shadow-lg">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              My Tasks
            </h1>
            <p className="text-gray-600 mt-1">
              {taskCount === 0
                ? "No tasks yet. Create your first task!"
                : `You have ${taskCount} ${taskCount === 1 ? "task" : "tasks"}`}
            </p>
          </div>
        </div>

        {/* Add Task Button */}
        <button
          onClick={onAddTask}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">Add Task</span>
        </button>
      </div>
    </header>
  );
}
