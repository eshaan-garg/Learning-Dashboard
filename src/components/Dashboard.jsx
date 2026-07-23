import { useApi } from '../hooks/useApi';

export default function Dashboard() {
  const { data, loading, error } = useApi('/dashboard');

  if (loading) return <LoadingSkeleton />;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  const stats = [
    { label: 'Total Learnings', value: data.total, color: 'bg-primary-500' },
    { label: 'Skills', value: data.totalByType?.skill || 0, color: 'bg-emerald-500' },
    { label: 'Projects', value: data.totalByType?.project || 0, color: 'bg-amber-500' },
    { label: 'Notes', value: data.totalByType?.note || 0, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} opacity-20`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold mb-4">Learning Streak</h3>
          <div className="text-center">
            <p className="text-5xl font-bold text-primary-600 dark:text-primary-400">
              {data.streak}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {data.streak === 1 ? 'day' : 'days'} in a row
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold mb-4">Avg. Skill Proficiency</h3>
          <div className="text-center">
            <p className="text-5xl font-bold text-emerald-600 dark:text-emerald-400">
              {data.avgProficiency}%
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mt-4">
              <div
                className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${data.avgProficiency}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold mb-4">This Week</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Added this week</span>
              <span className="font-bold">{data.thisWeek}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Active projects</span>
              <span className="font-bold">{data.activeProjects}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Completed projects</span>
              <span className="font-bold">{data.completedProjects}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold mb-4">Recent Learnings</h3>
          {data.recent.length === 0 ? (
            <p className="text-gray-400 text-sm">No learnings yet. Add one!</p>
          ) : (
            <div className="space-y-3">
              {data.recent.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <span className="text-lg">
                    {item.type === 'skill' ? '🎯' : item.type === 'project' ? '🚀' : '📝'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.title}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold mb-4">Top Tags</h3>
          {data.topTags.length === 0 ? (
            <p className="text-gray-400 text-sm">No tags yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {data.topTags.map((t) => (
                <span
                  key={t.tag}
                  className="px-3 py-1.5 rounded-full text-sm bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800"
                >
                  {t.tag} ({t.count})
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="grid grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
