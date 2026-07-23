import { useState, useEffect } from 'react';
import { useApi, deleteLearning, updateProficiency, updateProjectStatus } from '../hooks/useApi';
import SkillCard from './SkillCard';
import ProjectCard from './ProjectCard';
import NoteCard from './NoteCard';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';

export default function LearningList({ type }) {
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('');
  const [category, setCategory] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const params = { type };
  if (search) params.search = search;
  if (tag) params.tag = tag;
  if (category) params.category = category;

  const { data, loading, error, refetch } = useApi('/learnings', { params });

  useEffect(() => {
    refetch();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    await deleteLearning(id);
    refetch();
  };

  const handleProficiencyChange = async (id, proficiency, target) => {
    await updateProficiency(id, proficiency, target);
    refetch();
  };

  const handleStatusChange = async (id, status) => {
    await updateProjectStatus(id, status);
    refetch();
  };

  const title = type === 'skill' ? 'Skills' : type === 'project' ? 'Projects' : 'Notes';

  const CardComponent = type === 'skill' ? SkillCard : type === 'project' ? ProjectCard : NoteCard;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder={`Search ${title.toLowerCase()}...`} />
        </div>
        <FilterPanel tag={tag} setTag={setTag} category={category} setCategory={setCategory} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-12">Error: {error}</div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <CardComponent
              key={item.id}
              item={item}
              onDelete={() => handleDelete(item.id)}
              onProficiencyChange={(prof, target) => handleProficiencyChange(item.id, prof, target)}
              onStatusChange={(status) => handleStatusChange(item.id, status)}
              onRefresh={refetch}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400">
          No {title.toLowerCase()} found. Add one!
        </div>
      )}
    </div>
  );
}
