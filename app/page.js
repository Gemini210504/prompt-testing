"use client";

import { useState } from "react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import useTasks from "@/hooks/useTasks";

export default function HomePage() {
  // Custom hook that handles all task logic
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();

  // State for current filter (all, active, completed)
  const [filter, setFilter] = useState("all");

  // State for task being edited (null if adding new task)
  const [editingTask, setEditingTask] = useState(null);

  // State to show/hide the task form
  const [showForm, setShowForm] = useState(false);

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // 'all' shows everything
  });

  // Calculate statistics for each category
  const stats = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  // Handler to open form for adding new task
  const handleAddClick = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  // Handler to open form for editing existing task
  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Handler to save task (either add new or update existing)
  const handleSaveTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setShowForm(false);
    setEditingTask(null);
  };

  // Handler to cancel form
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* App Header */}
        <Header onAddTask={handleAddClick} taskCount={stats.all} />

        {/* Filter Bar */}
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          stats={stats}
        />

        {/* Task Form Modal */}
        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={handleSaveTask}
            onCancel={handleCancelForm}
          />
        )}

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onEdit={handleEditClick}
          onDelete={deleteTask}
          onToggle={toggleComplete}
          filter={filter}
        />
      </div>
    </div>
  );
}
