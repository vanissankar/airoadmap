import React from 'react';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';

export const DailyTaskCard = ({ dayNumber, tasks, completed = false, onToggle, onDelete }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className={`p-4 rounded-lg border-l-4 transition-all ${
      completed
        ? 'bg-green-50 dark:bg-green-900 border-green-500'
        : 'bg-blue-50 dark:bg-blue-900 border-blue-500'
    }`}>
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex-1 text-left flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          {completed ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 text-blue-500" />
          )}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Day {dayNumber}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{tasks.length} tasks</p>
          </div>
        </button>

        <div className="flex gap-2">
          <button
            onClick={onToggle}
            className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
              completed
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {completed ? 'Done' : 'Mark Done'}
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-2 border-t border-current border-opacity-20 pt-4">
          {tasks.map((task, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-base mt-0.5">✓</span>
              <span>{task}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
