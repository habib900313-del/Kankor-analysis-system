import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const SCHOOL_INFO = {
  name: 'لیسه حبیبیه',
  province: 'کابل',
  type: 'خصوصی',
  yearsAvailable: 10,
};

const YEARLY_STATS = [
  { year: '1394', students: 180, passed: 165, avgScore: 298 },
  { year: '1395', students: 195, passed: 182, avgScore: 304 },
  { year: '1396', students: 210, passed: 198, avgScore: 310 },
  { year: '1397', students: 220, passed: 205, avgScore: 315 },
  { year: '1398', students: 205, passed: 188, avgScore: 308 },
  { year: '1399', students: 230, passed: 215, avgScore: 318 },
  { year: '1400', students: 250, passed: 235, avgScore: 324 },
  { year: '1401', students: 265, passed: 250, avgScore: 329 },
  { year: '1402', students: 280, passed: 268, avgScore: 332 },
  { year: '1403', students: 290, passed: 278, avgScore: 335 },
];

const TOP_STUDENTS = [
  { rank: 1, name: 'محمدامین حسینی', score: 352, year: '1403', field: 'طب' },
  { rank: 2, name: 'فاطمه احمدی', score: 348, year: '1403', field: 'انجنیری' },
  { rank: 3, name: 'زهرا محمدی', score: 341, year: '1402', field: 'حقوق' },
  { rank: 4, name: 'علی رضایی', score: 339, year: '1403', field: 'کامپیوتر ساینس' },
  { rank: 5, name: 'مریم یوسفی', score: 337, year: '1402', field: 'طب' },
  { rank: 6, name: 'سید حسن موسوی', score: 335, year: '1403', field: 'اقتصاد' },
  { rank: 7, name: 'لیلا نوری', score: 334, year: '1401', field: 'انجنیری' },
  { rank: 8, name: 'محمد جواد اکبری', score: 332, year: '1403', field: 'طب' },
  { rank: 9, name: 'سارا قاسمی', score: 330, year: '1402', field: 'ادبیات' },
  { rank: 10, name: 'رضا نوری', score: 328, year: '1403', field: 'کامپیوتر ساینس' },
  { rank: 11, name: 'نرگس رحیمی', score: 327, year: '1401', field: 'طب' },
  { rank: 12, name: 'احمد کریمی', score: 325, year: '1402', field: 'حقوق' },
  { rank: 13, name: 'سمیه حسنی', score: 324, year: '1403', field: 'انجنیری' },
  { rank: 14, name: 'مصطفی جعفری', score: 322, year: '1401', field: 'اقتصاد' },
  { rank: 15, name: 'مینا رضایی', score: 321, year: '1402', field: 'ادبیات' },
  { rank: 16, name: 'حسن محمدی', score: 320, year: '1403', field: 'کامپیوتر ساینس' },
  { rank: 17, name: 'زینب کاظمی', score: 319, year: '1401', field: 'حقوق' },
  { rank: 18, name: 'عباس نوری', score: 318, year: '1402', field: 'انجنیری' },
  { rank: 19, name: 'فریبا احمدی', score: 317, year: '1403', field: 'طب' },
  { rank: 20, name: 'کمال الدین رحیمی', score: 316, year: '1401', field: 'اقتصاد' },
];

const NATIONAL_AVG = [
  { year: '1394', avgScore: 278, passRate: 78 },
  { year: '1395', avgScore: 281, passRate: 79 },
  { year: '1396', avgScore: 284, passRate: 80 },
  { year: '1397', avgScore: 286, passRate: 81 },
  { year: '1398', avgScore: 283, passRate: 79 },
  { year: '1399', avgScore: 288, passRate: 82 },
  { year: '1400', avgScore: 291, passRate: 83 },
  { year: '1401', avgScore: 294, passRate: 84 },
  { year: '1402', avgScore: 296, passRate: 85 },
  { year: '1403', avgScore: 298, passRate: 85 },
];

const COMPARE_SCHOOLS = [
  { name: 'لیسه عالی خیریه', avgScore: 312, passRate: 93, students: 2180 },
  { name: 'لیسه امانی', avgScore: 287, passRate: 85, students: 1550 },
  { name: 'لیسه عبدالرحمان', avgScore: 298, passRate: 90, students: 1900 },
  { name: 'لیسه سلطان غیاث الدین', avgScore: 305, passRate: 91, students: 1750 },
];

const PIE_COLORS = ['#10b981', '#ef4444'];

export default function SchoolDetailPage() {
  const location = useLocation();
  const [compareTarget, setCompareTarget] = useState('national');
  const [tableSort, setTableSort] = useState({ key: 'year', dir: 'desc' });

  // Get school data from navigation state or use default
  const schoolData = location.state || { schoolName: SCHOOL_INFO.name, province: SCHOOL_INFO.province };
  
  // Update SCHOOL_INFO if data was passed
  if (location.state && location.state.schoolName) {
    SCHOOL_INFO.name = location.state.schoolName;
    SCHOOL_INFO.province = location.state.province || SCHOOL_INFO.province;
  }

  const chartData = useMemo(() => {
    return YEARLY_STATS.map(s => ({
      year: s.year,
      avgScore: s.avgScore,
      passRate: Math.round((s.passed / s.students) * 100),
      students: s.students,
      failed: s.students - s.passed,
    }));
  }, []);

  const kpi = useMemo(() => {
    const totalStudents = YEARLY_STATS.reduce((a, b) => a + b.students, 0);
    const totalPassed = YEARLY_STATS.reduce((a, b) => a + b.passed, 0);
    const totalFailed = totalStudents - totalPassed;
    const totalNoResult = Math.round(totalStudents * 0.015);
    const avgScore = Math.round(YEARLY_STATS.reduce((a, b) => a + b.avgScore, 0) / YEARLY_STATS.length);
    const passPct = Math.round((totalPassed / totalStudents) * 100);
    const sortedByPass = [...YEARLY_STATS].sort((a, b) => (b.passed / b.students) - (a.passed / a.students));
    const best = sortedByPass[0];
    const worst = sortedByPass[sortedByPass.length - 1];
    return { totalStudents, totalPassed, totalFailed, totalNoResult, avgScore, passPct, best, worst };
  }, []);

  const pieData = useMemo(() => {
    return [
      { name: 'کامیاب', value: kpi.totalPassed },
      { name: 'ناکام', value: kpi.totalStudents - kpi.totalPassed },
    ];
  }, [kpi]);

  const compareData = useMemo(() => {
    const schoolAvg = kpi.avgScore;
    const schoolPass = kpi.passPct;
    if (compareTarget === 'national') {
      const natAvg = Math.round(NATIONAL_AVG.reduce((a, b) => a + b.avgScore, 0) / NATIONAL_AVG.length);
      const natPass = Math.round(NATIONAL_AVG.reduce((a, b) => a + b.passRate, 0) / NATIONAL_AVG.length);
      return [
        { name: 'میانگین نمره', thisSchool: schoolAvg, other: natAvg },
        { name: 'نرخ کامیابی (%)', thisSchool: schoolPass, other: natPass },
      ];
    }
    const other = COMPARE_SCHOOLS.find(s => s.name === compareTarget);
    if (!other) return [];
    return [
      { name: 'میانگین نمره', thisSchool: schoolAvg, other: other.avgScore },
      { name: 'نرخ کامیابی (%)', thisSchool: schoolPass, other: other.passRate },
    ];
  }, [compareTarget, kpi]);

  const sortedYearly = useMemo(() => {
    const list = [...YEARLY_STATS];
    list.sort((a, b) => {
      const av = a[tableSort.key];
      const bv = b[tableSort.key];
      if (typeof av === 'string') {
        return tableSort.dir === 'asc' ? av.localeCompare(bv, 'fa') : bv.localeCompare(av, 'fa');
      }
      return tableSort.dir === 'asc' ? av - bv : bv - av;
    });
    return list.map(s => ({ ...s, failed: s.students - s.passed, passRate: Math.round((s.passed / s.students) * 100) }));
  }, [tableSort]);

  const handleTableSort = (key) => {
    setTableSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' });
  };

  const SortIcon = ({ col }) => {
    if (tableSort.key !== col) return <span className="text-gray-300 mr-1">↕</span>;
    return <span className="text-blue-600 mr-1">{tableSort.dir === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{SCHOOL_INFO.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  {SCHOOL_INFO.province}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  {SCHOOL_INFO.type}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {SCHOOL_INFO.yearsAvailable.toLocaleString('fa-IR')} سال داده
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">مجموع متقاضیان</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.totalStudents.toLocaleString('fa-IR')}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">میانگین نمره (۱۰ سال)</p>
            <p className="text-2xl font-bold text-blue-600">{kpi.avgScore.toLocaleString('fa-IR')}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">نرخ کامیابی کلی</p>
            <p className="text-2xl font-bold text-emerald-600">{kpi.passPct}%</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">بهترین سال</p>
            <p className="text-lg font-bold text-emerald-700">{kpi.best?.year || '-'}</p>
            <p className="text-sm text-gray-500">{kpi.best ? `نمره ${kpi.best.avgScore} — ${Math.round((kpi.best.passed / kpi.best.students) * 100)}%` : ''}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">ضعیف‌ترین سال</p>
            <p className="text-lg font-bold text-red-700">{kpi.worst?.year || '-'}</p>
            <p className="text-sm text-gray-500">{kpi.worst ? `نمره ${kpi.worst.avgScore} — ${Math.round((kpi.worst.passed / kpi.worst.students) * 100)}%` : ''}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">تعداد کامیاب‌ها</p>
            <p className="text-2xl font-bold text-emerald-600">{kpi.totalPassed.toLocaleString('fa-IR')}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">تعداد ناکام‌ها</p>
            <p className="text-2xl font-bold text-red-600">{kpi.totalFailed.toLocaleString('fa-IR')}</p>
          </div>
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">تعداد بی‌نتیجه‌ها</p>
            <p className="text-2xl font-bold text-amber-600">{kpi.totalNoResult.toLocaleString('fa-IR')}</p>
          </div>
        </div>

        {/* 10-Year Trend */}
          <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <h3 className="text-base font-bold text-gray-800 mb-4">روند ۱۰ ساله</h3>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="avgScore" name="میانگین نمره" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="passRate" name="نرخ کامیابی (%)" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">مقایسه سالانه</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="students" name="متقاضیان" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="passed" name="کامیاب" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="failed" name="ناکام" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">کامیاب vs ناکام (مجموع ۱۰ سال)</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [value.toLocaleString('fa-IR'), name]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-base font-bold text-gray-800">مقایسه با مکتب / میانگین ملی</h3>
            <select value={compareTarget} onChange={e => setCompareTarget(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="national">میانگین ملی</option>
              {COMPARE_SCHOOLS.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="h-56" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compareData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="thisSchool" name={SCHOOL_INFO.name} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="other" name={compareTarget === 'national' ? 'میانگین ملی' : compareTarget} fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yearly Table */}
        <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200">
            <h3 className="text-base font-bold text-gray-800">جزئیات سالانه</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleTableSort('year')}>
                    <span className="flex items-center">سال <SortIcon col="year" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleTableSort('students')}>
                    <span className="flex items-center justify-center">متقاضیان <SortIcon col="students" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleTableSort('passed')}>
                    <span className="flex items-center justify-center">کامیاب <SortIcon col="passed" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">ناکام</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleTableSort('avgScore')}>
                    <span className="flex items-center justify-center">میانگین نمره <SortIcon col="avgScore" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">نرخ کامیابی</th>
                </tr>
              </thead>
              <tbody>
                {sortedYearly.map((s) => (
                  <tr key={s.year} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-3 px-4 font-medium text-gray-900">{s.year}</td>
                    <td className="py-3 px-4 text-center text-gray-900 tabular-nums">{s.students.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center text-emerald-700 font-medium tabular-nums">{s.passed.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center text-red-600 font-medium tabular-nums">{s.failed.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center font-semibold text-gray-900 tabular-nums">{s.avgScore.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.passRate}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 w-8">{s.passRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Students */}
        <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200">
            <h3 className="text-base font-bold text-gray-800">شاگردان برتر</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600">رتبه</th>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600">نام</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">نمره</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">سال</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">رشته</th>
                </tr>
              </thead>
              <tbody>
                {TOP_STUDENTS.map((s) => (
                  <tr key={s.rank} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                        s.rank <= 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {s.rank.toLocaleString('fa-IR')}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900 tabular-nums">{s.score.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{s.year}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">{s.field}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
