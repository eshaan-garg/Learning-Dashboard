const { getStore, calculateStreak } = require('./_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const store = getStore();

  const totalByType = {};
  store.learnings.forEach(l => {
    totalByType[l.type] = (totalByType[l.type] || 0) + 1;
  });

  const avgProf = store.skills.length > 0
    ? Math.round(store.skills.reduce((sum, s) => sum + (s.proficiency || 0), 0) / store.skills.length)
    : 0;

  const activeProjects = store.projects.filter(p => p.status === 'active').length;
  const completedProjects = store.projects.filter(p => p.status === 'completed').length;

  const recent = [...store.learnings]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5)
    .map(l => {
      const item = { ...l };
      try { item.tags = JSON.parse(item.tags); } catch { item.tags = []; }
      return item;
    });

  const catCounts = {};
  store.learnings.forEach(l => {
    if (l.category) {
      catCounts[l.category] = (catCounts[l.category] || 0) + 1;
    }
  });
  const categories = Object.entries(catCounts)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const tagCounts = {};
  store.learnings.forEach(l => {
    try {
      JSON.parse(l.tags || '[]').forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    } catch {}
  });
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag, count]) => ({ tag, count }));

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const thisWeek = store.learnings.filter(l => new Date(l.created_at) >= weekAgo).length;

  const streak = calculateStreak();

  return res.status(200).json({
    total: store.learnings.length,
    totalByType,
    avgProficiency: avgProf,
    activeProjects,
    completedProjects,
    recent,
    categories,
    topTags,
    thisWeek,
    streak,
  });
};
