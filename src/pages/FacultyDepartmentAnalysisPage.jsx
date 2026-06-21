import React, { useState } from 'react';
import SimpleKpiCard from '../components/SimpleKpiCard';

const FACULTY_DATA = [
  { name: 'طب', university: 'پوهنتون کابل', students: 18450 },
  { name: 'انجنیری', university: 'پوهنتون کابل', students: 15230 },
  { name: 'حقوق', university: 'پوهنتون هرات', students: 12890 },
  { name: 'اقتصاد', university: 'پوهنتون مزار شریف', students: 11200 },
  { name: 'کامپیوتر ساینس', university: 'پوهنتون کابل', students: 9870 },
  { name: 'ادبیات', university: 'پوهنتون هرات', students: 8650 },
  { name: 'زراعت', university: 'پوهنتون ننگرهار', students: 7430 },
  { name: 'تعلیم و تربیه', university: 'پوهنتون کابل', students: 6890 },
  { name: 'ژورنالیزم', university: 'پوهنتون کابل', students: 5230 },
  { name: 'شرعیات', university: 'پوهنتون مزار شریف', students: 4560 },
];

const DEPARTMENT_DATA = [
  { name: 'جراحی عمومی', faculty: 'طب', university: 'پوهنتون کابل', students: 3240, maxScore: 352, minScore: 198 },
  { name: 'دندان پزشکی', faculty: 'طب', university: 'پوهنتون کابل', students: 2890, maxScore: 348, minScore: 201 },
  { name: 'مهندسی مدنی', faculty: 'انجنیری', university: 'پوهنتون کابل', students: 4100, maxScore: 340, minScore: 195 },
  { name: 'مهندسی برق', faculty: 'انجنیری', university: 'پوهنتون کابل', students: 3780, maxScore: 338, minScore: 192 },
  { name: 'حقوق بین‌الملل', faculty: 'حقوق', university: 'پوهنتون هرات', students: 3120, maxScore: 335, minScore: 188 },
  { name: 'حقوق جزا', faculty: 'حقوق', university: 'پوهنتون هرات', students: 2890, maxScore: 332, minScore: 185 },
  { name: 'اقتصاد بین‌الملل', faculty: 'اقتصاد', university: 'پوهنتون مزار شریف', students: 2650, maxScore: 330, minScore: 190 },
  { name: 'بانکداری', faculty: 'اقتصاد', university: 'پوهنتون مزار شریف', students: 2340, maxScore: 328, minScore: 187 },
  { name: 'سافت وییر', faculty: 'کامپیوتر ساینس', university: 'پوهنتون کابل', students: 3120, maxScore: 345, minScore: 205 },
  { name: 'شبکه‌ها', faculty: 'کامپیوتر ساینس', university: 'پوهنتون کابل', students: 2780, maxScore: 342, minScore: 200 },
  { name: 'ادبیات فارسی', faculty: 'ادبیات', university: 'پوهنتون هرات', students: 2450, maxScore: 338, minScore: 195 },
  { name: 'ادبیات پشتو', faculty: 'ادبیات', university: 'پوهنتون هرات', students: 1980, maxScore: 335, minScore: 190 },
  { name: 'زراعت عمومی', faculty: 'زراعت', university: 'پوهنتون ننگرهار', students: 2100, maxScore: 325, minScore: 185 },
  { name: 'باغداری', faculty: 'زراعت', university: 'پوهنتون ننگرهار', students: 1870, maxScore: 322, minScore: 180 },
  { name: 'ریاضی', faculty: 'تعلیم و تربیه', university: 'پوهنتون کابل', students: 1950, maxScore: 330, minScore: 188 },
];

const UNIVERSITIES = ['همه پوهنتون‌ها', 'پوهنتون کابل', 'پوهنتون هرات', 'پوهنتون مزار شریف', 'پوهنتون ننگرهار'];
const FACULTIES = ['همه پوهنخی‌ها', 'طب', 'انجنیری', 'حقوق', 'اقتصاد', 'کامپیوتر ساینس', 'ادبیات', 'زراعت', 'تعلیم و تربیه'];

const FacultyDepartmentAnalysisPage = () => {
  const [activeTab, setActiveTab] = useState('faculty');
  const [search, setSearch] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('همه پوهنتون‌ها');
  const [selectedFaculty, setSelectedFaculty] = useState('همه پوهنخی‌ها');

  const isFaculty = activeTab === 'faculty';
  const data = isFaculty ? FACULTY_DATA : DEPARTMENT_DATA;

  const filtered = data.filter(d => {
    const matchesSearch =
      d.name.includes(search.trim()) ||
      d.university.includes(search.trim()) ||
      (!isFaculty && d.faculty.includes(search.trim()));
    const matchesUniversity = selectedUniversity === 'همه پوهنتون‌ها' || d.university === selectedUniversity;
    const matchesFaculty = isFaculty || selectedFaculty === 'همه پوهنخی‌ها' || d.faculty === selectedFaculty;
    return matchesSearch && matchesUniversity && matchesFaculty;
  });

  const totalItems = filtered.length;
  const totalStudents = filtered.reduce((s, d) => s + d.students, 0);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل پوهنخی و دیپارتمنت</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس پوهنخی‌ها و دیپارتمنت‌ها</p>
        </div>

        {/* Tabs + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 inline-flex">
            <button
              onClick={() => { setActiveTab('faculty'); setSearch(''); setSelectedUniversity('همه پوهنتون‌ها'); setSelectedFaculty('همه پوهنخی‌ها'); }}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isFaculty
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              پوهنخی
            </button>
            <button
              onClick={() => { setActiveTab('department'); setSearch(''); setSelectedUniversity('همه پوهنتون‌ها'); setSelectedFaculty('همه پوهنخی‌ها'); }}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                !isFaculty
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              دیپارتمنت
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-green-100 to-sky-100 min-w-[180px]"
            >
              {UNIVERSITIES.map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>

            {!isFaculty && (
              <select
                value={selectedFaculty}
                onChange={(e) => setSelectedFaculty(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-green-100 to-sky-100 min-w-[160px]"
              >
                {FACULTIES.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            )}

            <input
              type="text"
              placeholder="جستجو..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-56 px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-green-100 to-sky-100"
            />
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          <SimpleKpiCard
            title="مجموع آیتم‌ها"
            value={totalItems.toLocaleString('fa-IR')}
            icon="📁"
            color="blue"
          />
          <SimpleKpiCard
            title="مجموع تعداد محصل"
            value={totalStudents.toLocaleString('fa-IR')}
            icon="👥"
            color="green"
          />
        </div>

        {/* Table + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Table */}
          <div className="lg:col-span-2 relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">
                {isFaculty ? 'لیست پوهنخی‌ها' : 'لیست دیپارتمنت‌ها'}
              </h3>
              <span className="text-xs text-gray-500">{filtered.length} مورد</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">
                      {isFaculty ? 'نام پوهنخی' : 'نام دیپارتمنت'}
                    </th>
                    {!isFaculty && (
                      <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">پوهنخی مربوطه</th>
                    )}
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">نام پوهنتون</th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">تعداد محصل</th>
                    {!isFaculty && (
                      <>
                        <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">بیشترین نمره</th>
                        <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">کمترین نمره</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 sm:py-4 sm:px-4 font-medium text-gray-900">{item.name}</td>
                      {!isFaculty && (
                        <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600">{item.faculty}</td>
                      )}
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600">{item.university}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{item.students.toLocaleString('fa-IR')}</td>
                      {!isFaculty && (
                        <>
                          <td className="py-3 px-3 sm:py-4 sm:px-4 text-blue-700 font-semibold tabular-nums">{item.maxScore}</td>
                          <td className="py-3 px-3 sm:py-4 sm:px-4 text-amber-700 font-semibold tabular-nums">{item.minScore}</td>
                        </>
                      )}
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={isFaculty ? 3 : 6} className="py-12 text-center text-gray-500">
                        موردی یافت نشد.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            {isFaculty ? (
              <>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">تحلیل پوهنخی‌ها</h3>
                <p className="text-xs text-gray-500 mb-5">مقایسه تعداد محصل در پوهنخی‌ها</p>
                <div className="space-y-4">
                  {filtered.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">موردی یافت نشد.</p>
                  ) : (() => {
                    const maxStudents = Math.max(...filtered.map(f => f.students));
                    return filtered.map((faculty, idx) => {
                      const pct = Math.round((faculty.students / maxStudents) * 100);
                      return (
                        <div key={idx} className="group">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-semibold text-gray-800">{faculty.name}</span>
                            <span className="text-sm font-bold text-gray-700 tabular-nums">{faculty.students.toLocaleString('fa-IR')}</span>
                          </div>
                          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-90"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: idx % 2 === 0 ? '#3b82f6' : '#10b981',
                              }}
                            />
                          </div>
                          <div className="text-left mt-0.5">
                            <span className="text-[11px] text-gray-500 font-medium">{pct.toLocaleString('fa-IR')}%</span>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">تحلیل دیپارتمنت‌ها</h3>
                <p className="text-xs text-gray-500 mb-5">مقایسه تعداد محصل در دیپارتمنت‌ها</p>
                <div className="space-y-3">
                  {filtered.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">موردی یافت نشد.</p>
                  ) : (() => {
                    const maxStudents = Math.max(...filtered.map(d => d.students));
                    return filtered.map((dept, idx) => {
                      const pct = Math.round((dept.students / maxStudents) * 100);
                      return (
                        <div key={idx} className="group">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-semibold text-gray-800">{dept.name}</span>
                            <span className="text-sm font-bold text-gray-700 tabular-nums">{dept.students.toLocaleString('fa-IR')}</span>
                          </div>
                          <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-90"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: idx % 2 === 0 ? '#8b5cf6' : '#f59e0b',
                              }}
                            />
                          </div>
                          <div className="text-left mt-0.5">
                            <span className="text-[11px] text-gray-500 font-medium">{pct.toLocaleString('fa-IR')}%</span>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDepartmentAnalysisPage;
