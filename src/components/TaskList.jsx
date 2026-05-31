'use client';

import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';

export default function TaskList({ tasks, onUpdateStatus }) {
  if (tasks.length === 0) {
    return (
      <div className="p-10 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <p className="text-gray-400 font-medium">No tasks found. Sync your emails to extract new tasks!</p>
      </div>
    );
  }

  const priorityColors = {
    high: 'text-rose-600 bg-rose-50',
    medium: 'text-amber-600 bg-amber-50',
    low: 'text-blue-600 bg-blue-50',
  };

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="group p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
        >
          <button
            onClick={() => onUpdateStatus(task._id, task.status === 'completed' ? 'pending' : 'completed')}
            className={`mt-1 transition-colors duration-200 ${
              task.status === 'completed' ? 'text-emerald-500' : 'text-gray-300 hover:text-blue-500'
            }`}
          >
            {task.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className={`font-semibold text-gray-900 truncate ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
                {task.title}
              </h3>
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${priorityColors[task.priority]}`}>
                {task.priority}
              </span>
            </div>
            
            {task.description && (
              <p className="text-sm text-gray-500 mb-3 line-clamp-2">{task.description}</p>
            )}
            
            <div className="flex items-center gap-4 text-xs text-gray-400">
              {task.deadline && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 rounded-lg border border-gray-100">
                  <Clock size={12} className="text-gray-400" />
                  <span className="font-medium">{new Date(task.deadline).toLocaleDateString()}</span>
                </div>
              )}
              {task.sourceEmail && (
                <div className="truncate hidden sm:block">
                  Via: <span className="text-gray-600 font-medium italic">"{task.sourceEmail}"</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
