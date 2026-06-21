import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

const PROVINCES = [
  'همه ولایات', 'کابل', 'هرات', 'مزار شریف', 'قندهار', 'جلال آباد', 'غزنی',
  'بامیان', 'بغلان', 'بلخ', 'پروان', 'پکتیا', 'کندز', 'فاریاب',
  'ننگرهار', 'لغمان', 'لوگر', 'خوست', 'پکتیکا', 'زابل', 'ارزگان',
  'سرپل', 'سمنگان', 'تخار', 'بدخشان', 'کنر', 'نورستان', 'دایکندی',
  'غور', 'بادغیس', 'نیمروز', 'فراه', 'جوزجان', 'هلمند', 'کاپیسا', 'وردک', 'پنجشیر'
];

const YEARS = ['1403', '1402', '1401', '1400'];

const SCHOOLS_DATA = [
  { id: 1, name: 'لیسه عالی خیریه', province: 'کابل', type: 'دولتی', students: 420, passed: 389, avgScore: 312, year: '1403' },
  { id: 2, name: 'لیسه عبدالرحمان', province: 'کابل', type: 'دولتی', students: 380, passed: 341, avgScore: 298, year: '1403' },
  { id: 3, name: 'لیسه حبیبیه', province: 'کابل', type: 'خصوصی', students: 290, passed: 278, avgScore: 335, year: '1403' },
  { id: 4, name: 'لیسه امانی', province: 'کابل', type: 'دولتی', students: 310, passed: 265, avgScore: 287, year: '1403' },
  { id: 5, name: 'لیسه سلطان غیاث الدین', province: 'هرات', type: 'دولتی', students: 350, passed: 320, avgScore: 305, year: '1403' },
  { id: 6, name: 'لیسه امام خمینی', province: 'هرات', type: 'خصوصی', students: 210, passed: 198, avgScore: 322, year: '1403' },
  { id: 7, name: 'لیسه امام عبدالرحمان', province: 'مزار شریف', type: 'دولتی', students: 400, passed: 365, avgScore: 301, year: '1403' },
  { id: 8, name: 'لیسه عالی قندهار', province: 'قندهار', type: 'دولتی', students: 330, passed: 290, avgScore: 292, year: '1403' },
  { id: 9, name: 'لیسه نسوان حبیبیه', province: 'کابل', type: 'خصوصی', students: 180, passed: 172, avgScore: 328, year: '1403' },
  { id: 10, name: 'لیسه نادرشاه', province: 'جلال آباد', type: 'دولتی', students: 280, passed: 245, avgScore: 284, year: '1403' },
  { id: 11, name: 'لیسه غزنی مرکزی', province: 'غزنی', type: 'دولتی', students: 260, passed: 225, avgScore: 279, year: '1403' },
  { id: 12, name: 'لیسه بامیان مرکزی', province: 'بامیان', type: 'دولتی', students: 190, passed: 175, avgScore: 295, year: '1403' },
  { id: 13, name: 'لیسه بلخ مرکزی', province: 'بلخ', type: 'دولتی', students: 310, passed: 285, avgScore: 299, year: '1403' },
  { id: 14, name: 'لیسه پروان مرکزی', province: 'پروان', type: 'دولتی', students: 240, passed: 215, avgScore: 291, year: '1403' },
  { id: 15, name: 'لیسه پکتیا مرکزی', province: 'پکتیا', type: 'دولتی', students: 220, passed: 190, avgScore: 282, year: '1403' },
  { id: 16, name: 'لیسه کندز مرکزی', province: 'کندز', type: 'دولتی', students: 270, passed: 240, avgScore: 286, year: '1403' },
  { id: 17, name: 'لیسه فاریاب مرکزی', province: 'فاریاب', type: 'دولتی', students: 230, passed: 200, avgScore: 278, year: '1403' },
  { id: 18, name: 'لیسه ننگرهار مرکزی', province: 'ننگرهار', type: 'دولتی', students: 290, passed: 255, avgScore: 288, year: '1403' },
  { id: 19, name: 'لیسه لغمان مرکزی', province: 'لغمان', type: 'دولتی', students: 200, passed: 170, avgScore: 276, year: '1403' },
  { id: 20, name: 'لیسه لوگر مرکزی', province: 'لوگر', type: 'دولتی', students: 210, passed: 180, avgScore: 280, year: '1403' },
  { id: 21, name: 'لیسه خوست مرکزی', province: 'خوست', type: 'دولتی', students: 250, passed: 220, avgScore: 285, year: '1403' },
  { id: 22, name: 'لیسه پکتیکا مرکزی', province: 'پکتیکا', type: 'دولتی', students: 180, passed: 150, avgScore: 272, year: '1403' },
  { id: 23, name: 'لیسه زابل مرکزی', province: 'زابل', type: 'دولتی', students: 160, passed: 135, avgScore: 275, year: '1403' },
  { id: 24, name: 'لیسه ارزگان مرکزی', province: 'ارزگان', type: 'دولتی', students: 170, passed: 140, avgScore: 270, year: '1403' },
  { id: 25, name: 'لیسه سرپل مرکزی', province: 'سرپل', type: 'دولتی', students: 190, passed: 165, avgScore: 281, year: '1403' },
  { id: 26, name: 'لیسه سمنگان مرکزی', province: 'سمنگان', type: 'دولتی', students: 200, passed: 175, avgScore: 283, year: '1403' },
  { id: 27, name: 'لیسه تخار مرکزی', province: 'تخار', type: 'دولتی', students: 260, passed: 230, avgScore: 287, year: '1403' },
  { id: 28, name: 'لیسه بدخشان مرکزی', province: 'بدخشان', type: 'دولتی', students: 220, passed: 190, avgScore: 277, year: '1403' },
  { id: 29, name: 'لیسه کنر مرکزی', province: 'کنر', type: 'دولتی', students: 180, passed: 155, avgScore: 274, year: '1403' },
  { id: 30, name: 'لیسه نورستان مرکزی', province: 'نورستان', type: 'دولتی', students: 150, passed: 125, avgScore: 268, year: '1403' },
  { id: 31, name: 'لیسه دایکندی مرکزی', province: 'دایکندی', type: 'دولتی', students: 170, passed: 150, avgScore: 282, year: '1403' },
  { id: 32, name: 'لیسه غور مرکزی', province: 'غور', type: 'دولتی', students: 160, passed: 135, avgScore: 273, year: '1403' },
  { id: 33, name: 'لیسه بادغیس مرکزی', province: 'بادغیس', type: 'دولتی', students: 140, passed: 115, avgScore: 269, year: '1403' },
  { id: 34, name: 'لیسه نیمروز مرکزی', province: 'نیمروز', type: 'دولتی', students: 130, passed: 110, avgScore: 271, year: '1403' },
  { id: 35, name: 'لیسه فراه مرکزی', province: 'فراه', type: 'دولتی', students: 180, passed: 155, avgScore: 276, year: '1403' },
  { id: 36, name: 'لیسه جوزجان مرکزی', province: 'جوزجان', type: 'دولتی', students: 200, passed: 175, avgScore: 280, year: '1403' },
  { id: 37, name: 'لیسه هلمند مرکزی', province: 'هلمند', type: 'دولتی', students: 240, passed: 205, avgScore: 278, year: '1403' },
  { id: 38, name: 'لیسه کاپیسا مرکزی', province: 'کاپیسا', type: 'دولتی', students: 160, passed: 140, avgScore: 284, year: '1403' },
  { id: 39, name: 'لیسه وردک مرکزی', province: 'وردک', type: 'دولتی', students: 190, passed: 165, avgScore: 281, year: '1403' },
  { id: 40, name: 'لیسه پنجشیر مرکزی', province: 'پنجشیر', type: 'دولتی', students: 150, passed: 135, avgScore: 289, year: '1403' },
];

const TREND_DATA = [
  { year: '1400', avgScore: 278, passRate: 78 },
  { year: '1401', avgScore: 284, passRate: 80 },
  { year: '1402', avgScore: 291, passRate: 83 },
  { year: '1403', avgScore: 298, passRate: 85 },
];

const SCORE_DISTRIBUTION = [
  { range: '۱۵۰-۲۰۰', count: 120 },
  { range: '۲۰۰-۲۵۰', count: 340 },
  { range: '۲۵۰-۳۰۰', count: 890 },
  { range: '۳۰۰-۳۵۰', count: 620 },
  { range: '۳۵۰-۴۰۰', count: 210 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
const PIE_COLORS = ['#10b981', '#ef4444'];

export default function SchoolAnalysisPage() {
  const navigate = useNavigate();
  const [year, setYear] = useState('1403');
  const [province, setProvince] = useState('همه');
  const [schoolType, setSchoolType] = useState('همه');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('passed');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [compareList, setCompareList] = useState([]);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let data = SCHOOLS_DATA.filter(s => s.year === year);
    if (province !== 'همه') data = data.filter(s => s.province === province);
    if (schoolType !== 'همه') data = data.filter(s => s.type === schoolType);
    if (search.trim()) data = data.filter(s => s.name.includes(search.trim()));
    return data;
  }, [year, province, schoolType, search]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    list.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv, 'fa') : bv.localeCompare(av, 'fa');
      }
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return list;
  }, [filtered, sortKey, sortDir]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page]);

  const totalPages = Math.ceil(sorted.length / pageSize);

  const kpi = useMemo(() => {
    const totalSchools = filtered.length;
    const totalCandidates = filtered.reduce((s, d) => s + d.students, 0);
    const totalPassed = filtered.reduce((s, d) => s + d.passed, 0);
    const overallPassPct = totalCandidates ? Math.round((totalPassed / totalCandidates) * 100) : 0;
    const avgScore = totalSchools ? Math.round(filtered.reduce((s, d) => s + d.avgScore, 0) / totalSchools) : 0;
    const sortedByPass = [...filtered].sort((a, b) => (b.passed / b.students) - (a.passed / a.students));
    const best = sortedByPass[0] || null;
    const worst = sortedByPass[sortedByPass.length - 1] || null;
    return { totalSchools, totalCandidates, overallPassPct, avgScore, best, worst };
  }, [filtered]);

  const barData = useMemo(() => {
    return [...filtered]
      .sort((a, b) => (b.passed / b.students) - (a.passed / a.students))
      .slice(0, 8)
      .map(s => ({
        name: s.name,
        passRate: Math.round((s.passed / s.students) * 100),
        avgScore: s.avgScore,
      }));
  }, [filtered]);

  const pieData = useMemo(() => {
    const totalStudents = filtered.reduce((s, d) => s + d.students, 0);
    const totalPassed = filtered.reduce((s, d) => s + d.passed, 0);
    const totalFailed = totalStudents - totalPassed;
    return [
      { name: 'کامیاب', value: totalPassed },
      { name: 'ناکام', value: totalFailed },
    ];
  }, [filtered]);

  const toggleCompare = (id) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const compareSchools = useMemo(() => {
    return SCHOOLS_DATA.filter(s => compareList.includes(s.id));
  }, [compareList]);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <span className="text-gray-300 mr-1">↕</span>;
    return <span className="text-blue-600 mr-1">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const passRate = (s) => Math.round((s.passed / s.students) * 100);

  return (
    <div className="bg-gray-50 min-h-screen pb-12" dir="rtl">
      {/* Header */}
        <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">تحلیل مکاتب</h1>
          <p className="text-gray-500 mt-1 text-sm">تحلیل نتایج کانکور بر اساس مکاتب</p>
        </div>
      </div>

      {/* Sticky Filters */}
        <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-3">
          <div className="flex flex-wrap gap-3 items-center">
            <select value={year} onChange={e => { setYear(e.target.value); setPage(1); }}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-white to-green-100 rounded-2xl min-w-[100px]">
              {YEARS.map(y => <option key={y} value={y}>سال {y}</option>)}
            </select>
            <select value={province} onChange={e => { setProvince(e.target.value); setPage(1); }}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-white to-green-100 min-w-[140px]">
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select value={schoolType} onChange={e => { setSchoolType(e.target.value); setPage(1); }}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-white to-green-100 min-w-[120px]">
              <option value="همه">دولتی و خصوصی</option>
              <option value="دولتی">دولتی</option>
              <option value="خصوصی">خصوصی</option>
            </select>
            <input type="text" placeholder="جستجوی مکتب..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gradient-to-br from-white to-green-100 flex-1 min-w-[180px]" />
            <button onClick={() => { setYear('1403'); setProvince('همه'); setSchoolType('همه'); setSearch(''); setPage(1); }}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm hover:bg-gray-200 transition">
              پاک کردن
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative bg-gradient-to-br from-white to-green-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">تعداد مکاتب</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.totalSchools}</p>
          </div>
          <div className="relative bg-gradient-to-br from-white to-red-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">میانگین نمره</p>
            <p className="text-2xl font-bold text-blue-600">{kpi.avgScore}</p>
          </div>
          <div className="relative bg-gradient-to-br from-white to-green-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">نرخ کامیابی</p>
            <p className="text-2xl font-bold text-emerald-600">{kpi.overallPassPct}%</p>
          </div>
          <div className="relative bg-gradient-to-br from-white to-red-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">تعداد متقاضیان</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.totalCandidates.toLocaleString('fa-IR')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">بهترین مکتب</p>
            <p className="text-lg font-bold text-emerald-700 truncate">{kpi.best ? kpi.best.name : '-'}</p>
            <p className="text-sm text-gray-500">{kpi.best ? `نمره ${kpi.best.avgScore} — کامیابی ${passRate(kpi.best)}%` : ''}</p>
          </div>
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <p className="text-gray-500 text-sm mb-1">ضعیف‌ترین مکتب</p>
            <p className="text-lg font-bold text-red-700 truncate">{kpi.worst ? kpi.worst.name : '-'}</p>
            <p className="text-sm text-gray-500">{kpi.worst ? `نمره ${kpi.worst.avgScore} — کامیابی ${passRate(kpi.worst)}%` : ''}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">مقایسه مکاتب برتر (نرخ کامیابی)</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-25} textAnchor="end" height={70} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [`${value}%`, 'نرخ کامیابی']} />
                  <Bar dataKey="passRate" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">کامیاب vs ناکام</h3>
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

          {/* Line Chart */}
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">روند نمرات و کامیابی</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TREND_DATA} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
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

          {/* Histogram */}
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <h3 className="text-base font-bold text-gray-800 mb-4">توزیع نمرات</h3>
            <div className="h-64" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SCORE_DISTRIBUTION} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [value.toLocaleString('fa-IR'), 'تعداد']} />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Comparison Section */}
        {compareSchools.length > 0 && (
          <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-gray-800">مقایسه مکاتب انتخاب شده</h3>
              <button onClick={() => setCompareList([])} className="text-sm text-red-600 hover:text-red-700">پاک کردن</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-right py-2 px-3 font-semibold text-gray-600">مکتب</th>
                    <th className="text-center py-2 px-3 font-semibold text-gray-600">ولایت</th>
                    <th className="text-center py-2 px-3 font-semibold text-gray-600">متقاضیان</th>
                    <th className="text-center py-2 px-3 font-semibold text-gray-600">کامیاب</th>
                    <th className="text-center py-2 px-3 font-semibold text-gray-600">نرخ کامیابی</th>
                    <th className="text-center py-2 px-3 font-semibold text-gray-600">میانگین نمره</th>
                  </tr>
                </thead>
                <tbody>
                  {compareSchools.map(s => (
                    <tr key={s.id} className="border-b border-gray-100">
                      <td className="py-2 px-3 font-medium text-gray-900">{s.name}</td>
                      <td className="py-2 px-3 text-center text-gray-600">{s.province}</td>
                      <td className="py-2 px-3 text-center text-gray-900">{s.students.toLocaleString('fa-IR')}</td>
                      <td className="py-2 px-3 text-center text-gray-900">{s.passed.toLocaleString('fa-IR')}</td>
                      <td className="py-2 px-3 text-center">
                        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                          {passRate(s)}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center font-semibold text-gray-900">{s.avgScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Schools Table */}
        <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-800">رتبه‌بندی مکاتب</h3>
            <span className="text-xs text-gray-500">{sorted.length} مکتب یافت شد</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600">#</th>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('name')}>
                    <span className="flex items-center">نام مکتب <SortIcon col="name" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('province')}>
                    <span className="flex items-center justify-center">ولایت <SortIcon col="province" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('type')}>
                    <span className="flex items-center justify-center">نوع <SortIcon col="type" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('students')}>
                    <span className="flex items-center justify-center">متقاضیان <SortIcon col="students" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('passed')}>
                    <span className="flex items-center justify-center">کامیاب <SortIcon col="passed" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">نرخ کامیابی</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600 cursor-pointer select-none" onClick={() => handleSort('avgScore')}>
                    <span className="flex items-center justify-center">میانگین <SortIcon col="avgScore" /></span>
                  </th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">مقایسه</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((s, idx) => {
                  const rank = (page - 1) * pageSize + idx + 1;
                  const rate = passRate(s);
                  let rowClass = 'border-b border-gray-100 hover:bg-gray-50 transition';
                  if (rank === 1) rowClass += ' bg-emerald-50/60';
                  if (rank === sorted.length) rowClass += ' bg-red-50/60';
                  return (
                    <tr key={s.id} className={rowClass}>
                      <td className="py-3 px-4 text-gray-500 font-mono">{rank.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-4 font-medium text-blue-700 cursor-pointer hover:underline" onClick={() => navigate('/school-detail')}>{s.name}</td>
                      <td className="py-3 px-4 text-center text-gray-600">{s.province}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${s.type === 'خصوصی' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                          {s.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center text-gray-900 tabular-nums">{s.students.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-4 text-center text-gray-900 tabular-nums">{s.passed.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${rate}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700 w-8">{rate}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-900">{s.avgScore}</td>
                      <td className="py-3 px-4 text-center">
                        <input type="checkbox" checked={compareList.includes(s.id)} onChange={() => toggleCompare(s.id)}
                          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                          title="اضافه به مقایسه" />
                      </td>
                    </tr>
                  );
                })}
                {paginated.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-gray-500">مکتبی یافت نشد.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-between">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
                قبلی
              </button>
              <span className="text-sm text-gray-600">
                صفحه {page.toLocaleString('fa-IR')} از {totalPages.toLocaleString('fa-IR')}
              </span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
                بعدی
              </button>
            </div>
          )}
        </div>

        {/* Helper Instruction */}
        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-blue-600 text-lg">📄</span>
              <p className="text-sm text-blue-800 font-medium">
                برای مشاهده نتیجه‌نامه روی نام شاگرد کلیک کنید
              </p>
            </div>
          </div>
        </div>

        {/* Top 10 Students */}
        <div className="relative bg-gradient-to-br from-green-50 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200">
            <h3 className="text-base font-bold text-gray-800">ده شاگرد برتر</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600">رتبه</th>
                  <th className="py-3 px-4 text-right font-semibold text-gray-600">نام شاگرد</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">مکتب</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">ولایت</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">نمره</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-600">نتیجه</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { rank: 1, name: 'محمدامین حسینی', school: 'لیسه حبیبیه', province: 'کابل', score: 352, status: 'کامیاب' },
                  { rank: 2, name: 'فاطمه احمدی', school: 'لیسه نسوان حبیبیه', province: 'کابل', score: 348, status: 'کامیاب' },
                  { rank: 3, name: 'احمدرضا کریمی', school: 'لیسه عالی خیریه', province: 'کابل', score: 345, status: 'کامیاب' },
                  { rank: 4, name: 'زهرا محمدی', school: 'لیسه حبیبیه', province: 'کابل', score: 341, status: 'کامیاب' },
                  { rank: 5, name: 'علی رضایی', school: 'لیسه امام خمینی', province: 'هرات', score: 339, status: 'کامیاب' },
                  { rank: 6, name: 'مریم یوسفی', school: 'لیسه عالی خیریه', province: 'کابل', score: 337, status: 'کامیاب' },
                  { rank: 7, name: 'سید حسن موسوی', school: 'لیسه سلطان غیاث الدین', province: 'هرات', score: 335, status: 'کامیاب' },
                  { rank: 8, name: 'لیلا نوری', school: 'لیسه امام عبدالرحمان', province: 'مزار شریف', score: 334, status: 'کامیاب' },
                  { rank: 9, name: 'محمد جواد اکبری', school: 'لیسه عبدالرحمان', province: 'کابل', score: 332, status: 'کامیاب' },
                  { rank: 10, name: 'سارا قاسمی', school: 'لیسه نسوان حبیبیه', province: 'کابل', score: 330, status: 'کامیاب' },
                ].map((s) => (
                  <tr key={s.rank} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${s.rank <= 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                        {s.rank.toLocaleString('fa-IR')}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{s.school}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{s.province}</td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900 tabular-nums">{s.score.toLocaleString('fa-IR')}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                        {s.status}
                      </span>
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
