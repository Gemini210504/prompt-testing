/**
 * FilterBar Component
 * Allows users to filter tasks by status
 */
export default function FilterBar({ currentFilter, onFilterChange, stats }) {
  const filters = [
    { id: "all", label: "All Tasks", count: stats.all },
    { id: "active", label: "Active", count: stats.active },
    { id: "completed", label: "Completed", count: stats.completed },
  ];

  return (
    <div className="mb-6">
      <div className="bg-white rounded-2xl shadow-lg p-2 flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`
              flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-200
              ${
                currentFilter === filter.id
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            <div className="flex items-center justify-center gap-2">
              <span>{filter.label}</span>
              <span
                className={`
                px-2 py-0.5 rounded-full text-xs font-bold
                ${
                  currentFilter === filter.id
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 text-gray-700"
                }
              `}
              >
                {filter.count}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
