import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SkillCard({ item, onDelete, onProficiencyChange, onRefresh }) {
  const skill = item.skill || {};
  const proficiency = skill.proficiency || 0;
  const target = skill.target_proficiency || 100;
  const [editing, setEditing] = useState(false);
  const [prof, setProf] = useState(proficiency);
  const [tgt, setTgt] = useState(target);

  const handleSave = () => {
    onProficiencyChange(prof, tgt);
    setEditing(false);
  };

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
        <span className="text-lg ml-2">🎯</span>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500 dark:text-gray-400">
            {editing ? (
              <span className="flex items-center gap-2">
                Proficiency:
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={prof}
                  onChange={(e) => setProf(Number(e.target.value))}
                  className="w-16 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm"
                />
                %
              </span>
            ) : (
              `${proficiency}%`
            )}
          </span>
          <span className="text-gray-400 text-xs">
            Target: {editing ? (
              <input
                type="number"
                min="0"
                max="100"
                value={tgt}
                onChange={(e) => setTgt(Number(e.target.value))}
                className="w-16 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-xs"
              />
            ) : (
              `${target}%`
            )}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div
            className="bg-primary-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${proficiency}%` }}
          />
        </div>
      </div>

      {item.category && (
        <span className="inline-block text-xs px-2 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 mb-3">
          {item.category}
        </span>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
        <div className="flex gap-2">
          {editing ? (
            <button
              onClick={handleSave}
              className="text-xs px-3 py-1 rounded bg-primary-500 text-white hover:bg-primary-600"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="text-xs px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              Edit Proficiency
            </button>
          )}
        </div>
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
