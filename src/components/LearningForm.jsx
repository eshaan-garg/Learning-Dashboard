import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi, createLearning, updateLearning } from '../hooks/useApi';

export default function LearningForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const { data: existing, loading: loadingExisting } = useApi(
    isEditing ? `/learnings/${id}` : null,
    {}
  );

  const [form, setForm] = useState({
    type: 'note',
    title: '',
    description: '',
    content: '',
    category: '',
    tags: '',
    proficiency: 0,
    target_proficiency: 100,
    status: 'active',
    repo_url: '',
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        type: existing.type,
        title: existing.title,
        description: existing.description || '',
        content: existing.content || '',
        category: existing.category || '',
        tags: (existing.tags || []).join(', '),
        proficiency: existing.skill?.proficiency || 0,
        target_proficiency: existing.skill?.target_proficiency || 100,
        status: existing.project?.status || 'active',
        repo_url: existing.project?.repo_url || '',
      });
    }
  }, [existing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: form.tags
          ? form.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : [],
      };

      if (isEditing) {
        await updateLearning(id, payload);
      } else {
        await createLearning(payload);
      }
      navigate('/');
    } catch (err) {
      alert('Error saving: ' + (err.response?.data?.error || err.message));
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors';

  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        {isEditing ? 'Edit Learning' : 'Add New Learning'}
      </h2>

      {isEditing && loadingExisting ? (
        <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm space-y-6"
        >
          <div>
            <label className={labelClass}>Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className={inputClass}
              disabled={isEditing}
            >
              <option value="note">Note</option>
              <option value="skill">Skill</option>
              <option value="project">Project</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputClass}
              placeholder="Enter title"
            />
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputClass}
              placeholder="Brief description"
            />
          </div>

          <div>
            <label className={labelClass}>Content / Notes</label>
            <textarea
              rows={6}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className={inputClass}
              placeholder="Detailed notes, key concepts..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
                placeholder="e.g. React, Python"
              />
            </div>
            <div>
              <label className={labelClass}>Tags (comma-separated)</label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className={inputClass}
                placeholder="e.g. hooks, async, testing"
              />
            </div>
          </div>

          {form.type === 'skill' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Current Proficiency: {form.proficiency}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.proficiency}
                  onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                  className="w-full mt-2"
                />
              </div>
              <div>
                <label className={labelClass}>Target Proficiency: {form.target_proficiency}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.target_proficiency}
                  onChange={(e) => setForm({ ...form, target_proficiency: Number(e.target.value) })}
                  className="w-full mt-2"
                />
              </div>
            </div>
          )}

          {form.type === 'project' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className={inputClass}
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Repo URL</label>
                <input
                  type="url"
                  value={form.repo_url}
                  onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
                  className={inputClass}
                  placeholder="https://github.com/..."
                />
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
            >
              {saving ? 'Saving...' : isEditing ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-2.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
