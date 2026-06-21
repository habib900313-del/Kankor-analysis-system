import React from 'react';

const TopSchoolsTable = () => {
  const schools = [
    {
      rank: 1,
      name: 'Afghan-Turk High School',
      region: 'کابل',
      score: 312.4,
      tier: 'Elite',
      grade: 'A'
    },
    {
      rank: 2,
      name: 'Habibia High School',
      region: 'کابل',
      score: 308.1,
      tier: 'Tier 1',
      grade: 'H'
    },
    {
      rank: 3,
      name: 'Esteqlal High School',
      region: 'کابل',
      score: 299.8,
      tier: 'Tier 1',
      grade: 'E'
    },
    {
      rank: 4,
      name: 'Mazar Specialized Lycee',
      region: 'بلخ',
      score: 294.5,
      tier: 'Tier 1',
      grade: 'M'
    }
  ];

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Elite': return 'bg-indigo-50 text-indigo-700';
      case 'Tier 1': return 'bg-indigo-50 text-indigo-700';
      default: return 'bg-slate-50 text-slate-700';
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return 'bg-tertiary-fixed text-tertiary';
      default: return 'bg-surface-variant text-primary';
    }
  };

  return (
    <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="font-headline font-bold text-lg text-primary">Elite Institutions</h4>
          <p className="text-secondary text-sm">Top Performance by Aggregate Score Ranking</p>
        </div>
        <button className="text-primary font-bold text-xs flex items-center gap-1 hover:underline">
          View All 1.2k Schools
          <span className="text-sm">↗</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-right border-b border-slate-100">
              <th className="pb-4 text-[10px] font-black text-secondary uppercase tracking-widest">رتبه</th>
              <th className="pb-4 text-[10px] font-black text-secondary uppercase tracking-widest">موسسه</th>
              <th className="pb-4 text-[10px] font-black text-secondary uppercase tracking-widest">ولایت</th>
              <th className="pb-4 text-[10px] font-black text-secondary uppercase tracking-widest">امتیاز میانگین</th>
              <th className="pb-4 text-left text-[10px] font-black text-secondary uppercase tracking-widest">چهارک</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {schools.map((school, index) => (
              <tr key={index} className="group hover:bg-slate-50 transition-colors">
                <td className="py-4 text-xs font-bold text-primary">#{school.rank.toString().padStart(2, '0')}</td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[10px] ${getGradeColor(school.grade)}`}>
                      {school.grade}
                    </div>
                    <span className="text-xs font-semibold text-on-surface">{school.name}</span>
                  </div>
                </td>
                <td className="py-4 text-xs text-secondary">{school.region}</td>
                <td className="py-4 text-xs font-bold text-primary">{school.score}</td>
                <td className="py-4 text-left">
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${getTierColor(school.tier)}`}>
                    {school.tier}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default TopSchoolsTable;
