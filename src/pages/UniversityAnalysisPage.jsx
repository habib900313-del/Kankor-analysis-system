import React, { useState, useMemo } from 'react';
import SimpleKpiCard from '../components/SimpleKpiCard';

const UNIVERSITY_DATA = [
  { name: 'پوهنتون کابل', students: 45230, faculties: 12, departments: 48 },
  { name: 'پوهنتون هرات', students: 32150, faculties: 10, departments: 36 },
  { name: 'پوهنتون مزار شریف', students: 28900, faculties: 9, departments: 32 },
  { name: 'پوهنتون بلخ', students: 21560, faculties: 8, departments: 30 },
  { name: 'پوهنتون ننگرهار', students: 18760, faculties: 8, departments: 28 },
  { name: 'پوهنتون قندهار', students: 15430, faculties: 7, departments: 24 },
  { name: 'پوهنتون کندز', students: 12340, faculties: 6, departments: 20 },
  { name: 'پوهنتون پکتیا', students: 9870, faculties: 5, departments: 18 },
  { name: 'پوهنتون غزنی', students: 7650, faculties: 5, departments: 16 },
  { name: 'پوهنتون بامیان', students: 6780, faculties: 4, departments: 14 },
];

const UniversityAnalysisPage = () => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const term = search.trim();
    if (!term) return UNIVERSITY_DATA;
    return UNIVERSITY_DATA.filter((u) => u.name.includes(term));
  }, [search]);

  const totalUniversities = UNIVERSITY_DATA.length;
  const totalStudents = UNIVERSITY_DATA.reduce((s, u) => s + u.students, 0);
  const maxStudents = Math.max(...UNIVERSITY_DATA.map((u) => u.students));

  const sortedByStudents = [...UNIVERSITY_DATA].sort((a, b) => b.students - a.students);
  const topUniversity = sortedByStudents[0];
  const bottomUniversity = sortedByStudents[sortedByStudents.length - 1];

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-gray-50 to-white min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل پوهنتون‌ها</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس پوهنتون‌ها</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          <SimpleKpiCard
            title="مجموع پوهنتون‌ها"
            value={totalUniversities.toLocaleString('fa-IR')}
            icon="🏛️"
            color="blue"
          />
          <SimpleKpiCard
            title="مجموع تعداد محصل"
            value={totalStudents.toLocaleString('fa-IR')}
            icon="👥"
            color="green"
          />
          <SimpleKpiCard
            title="بیشترین تعداد محصل در یک پوهنتون"
            value={maxStudents.toLocaleString('fa-IR')}
            icon="📈"
            color="purple"
          />
        </div>

        {/* Insight Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">پوهنتون با بیشترین محصل</p>
            <p className="text-lg font-bold text-emerald-700 truncate">{topUniversity.name}</p>
            <p className="text-sm text-gray-500">{topUniversity.students.toLocaleString('fa-IR')} محصل</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">پوهنتون با کمترین محصل</p>
            <p className="text-lg font-bold text-red-700 truncate">{bottomUniversity.name}</p>
            <p className="text-sm text-gray-500">{bottomUniversity.students.toLocaleString('fa-IR')} محصل</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-4 sm:mb-6">
          <input
            type="text"
            placeholder="جستجو پوهنتون..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          />
        </div>

        {/* Table + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Table */}
          <div className="lg:col-span-2 relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">لیست پوهنتون‌ها</h3>
              <span className="text-xs text-gray-500">{filtered.length} مورد</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">نام پوهنتون</th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">تعداد محصل</th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">تعداد پوهنخی‌ها</th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">تعداد دیپارتمنت‌ها</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-white/60 transition-colors">
                      <td className="py-3 px-3 sm:py-4 sm:px-4 font-medium text-gray-900">{item.name}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{item.students.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{item.faculties.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{item.departments.toLocaleString('fa-IR')}</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-gray-500">
                        موردی یافت نشد.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart Placeholder */}
         {/* University Analysis Chart */}
<div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">

  {/* Title */}
  <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
    نمودار تحلیل پوهنتون‌ها
  </h2>

  <p className="text-sm text-gray-600 mb-6">
    مقایسه تعداد محصلان در پوهنتون‌ها
  </p>

  {/* Chart */}
  <div className="space-y-5">

    {/* کابل */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          پوهنتون کابل
        </span>

        <span className="text-sm text-gray-600">
          ۱۲٬۵۰۰
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-blue-600 h-5 rounded-full transition-all duration-500 hover:bg-blue-700"
          style={{ width: "90%" }}
        ></div>
      </div>
    </div>

    {/* هرات */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          پوهنتون هرات
        </span>

        <span className="text-sm text-gray-600">
          ۹٬۸۰۰
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-sky-500 h-5 rounded-full transition-all duration-500 hover:bg-sky-600"
          style={{ width: "75%" }}
        ></div>
      </div>
    </div>

    {/* بلخ */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          پوهنتون بلخ
        </span>

        <span className="text-sm text-gray-600">
          ۷٬۲۰۰
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-indigo-500 h-5 rounded-full transition-all duration-500 hover:bg-indigo-600"
          style={{ width: "60%" }}
        ></div>
      </div>
    </div>

    {/* ننگرهار */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          پوهنتون ننگرهار
        </span>

        <span className="text-sm text-gray-600">
          ۵٬۹۰۰
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-cyan-500 h-5 rounded-full transition-all duration-500 hover:bg-cyan-600"
          style={{ width: "45%" }}
        ></div>
      </div>
    </div>

  </div>

  {/* Summary */}
  <div className="grid grid-cols-2 gap-4 mt-8">

    <div className="bg-white/70 rounded-xl p-4 text-center shadow-sm">
      <h3 className="text-2xl font-bold text-blue-700">
        ۴۰
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        مجموع پوهنتون‌ها
      </p>
    </div>

    <div className="bg-white/70 rounded-xl p-4 text-center shadow-sm">
      <h3 className="text-2xl font-bold text-indigo-700">
        ۵۲٬۰۰۰
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        مجموع محصلان
      </p>
    </div>

  </div>

</div>
        </div>
      </div>
    </div>
  );
};

export default UniversityAnalysisPage;
