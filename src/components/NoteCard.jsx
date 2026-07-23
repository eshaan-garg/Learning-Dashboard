import { Link } from 'react-router-dom';

export default function NoteCard({ item, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate">{item.title}</h3>
          {item.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {item.description}
            </p>
          )}
        </div>
        <span className="text-lg ml-2">📝</span>
      </div>

      {item.content && (
        <div className="text-sm text-gray-600 dark:text-gray-300 line-clamp-4 mb-3 whitespace-pre-wrap">
          {item.content}
        </div>
      )}

      <div className="flex items-center gap-2 mb-3">
        {item.category && (
          <span className="text-xs px-2 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
            {item.category}
          </span>
        )}
        {item.tags && item.tags.length > 0 && (
          <>
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
            {item.tags.length > 3 && (
              <span className="text-xs text-gray-400">+{item.tags.length - 3}</span>
            )}
          </>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs text-gray-400">
          {new Date(item.created_at).toLocaleDateString()}
        </span>
        <div className="flex gap-2">
          <Link
            to={`/edit/${item.id}`}
            className="text-xs px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Edit
          </Link>
          <button
            onClick={onDelete}
            className="text-xs px-3 py-1 rounded bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
