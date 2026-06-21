import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import StudentResultModal from '../components/StudentResultModal';

const DataSearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const navSearchQuery = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('');
  const [resultFilter, setResultFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'score', direction: 'desc' });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const provinces = [
    'کابل', 'هرات', 'بلخ', 'قندهار', 'ننگرهار', 'غزنی',
    'بدخشان', 'تخار', 'کندز', 'جوزجان', 'فاریاب', 'بادغیس',
    'نيمروز', 'فراه', 'کنر', 'نورستان', 'خوست', 'پکتیا',
    'پکتیکا', 'زابل', 'هلمند', 'ارزگان', 'پنجشیر', 'لغمان',
    'لوگر', 'کاپیسا', 'وردک', 'بامیان', 'پروان', 'سرپل',
    'غور', 'بغلان', 'سمنگان', 'دایکندی'
  ];

  const sampleData = [
    { id: 1, name: 'علی احمدی', province: 'کابل', school: 'مکتب عالی حکمت', result: 'کامیاب', score: 285 },
    { id: 2, name: 'فاطمه محمدی', province: 'هرات', school: 'مکتب نواب', result: 'کامیاب', score: 292 },
    { id: 3, name: 'محمد رضا', province: 'بلخ', school: 'مکتب امیر علی‌شیر', result: 'ناکام', score: 178 },
    { id: 4, name: 'مریم کریمی', province: 'قندهار', school: 'مکتب فردوسی', result: 'کامیاب', score: 267 },
    { id: 5, name: 'احمد علی', province: 'ننگرهار', school: 'مکتب رستم', result: 'ناکام', score: 195 },
    { id: 6, name: 'زهرا حسینی', province: 'غزنی', school: 'مکتب سعدی', result: 'کامیاب', score: 278 },
    { id: 7, name: 'حسن ابراهیمی', province: 'کابل', school: 'مکتب عالی حکمت', result: 'ناکام', score: 182 },
    { id: 8, name: 'سارا رضایی', province: 'هرات', school: 'مکتب نواب', result: 'کامیاب', score: 301 },
    { id: 9, name: 'رضا محمدی', province: 'بلخ', school: 'مکتب امیر علی‌شیر', result: 'ناکام', score: 167 },
    { id: 10, name: 'لیلا احمدی', province: 'قندهار', school: 'مکتب فردوسی', result: 'کامیاب', score: 289 },
    { id: 11, name: 'بهرام حسینی', province: 'ننگرهار', school: 'مکتب رستم', result: 'ناکام', score: 201 },
    { id: 12, name: 'مرضیه کریمی', province: 'غزنی', school: 'مکتب سعدی', result: 'کامیاب', score: 274 },
    { id: 13, name: 'عبدالله محمودی', province: 'بامیان', school: 'مکتب غرب', result: 'کامیاب', score: 310 },
    { id: 14, name: 'نرگس فتحی', province: 'پنجشیر', school: 'مکتب شهید', result: 'کامیاب', score: 325 },
    { id: 15, name: 'جاوید اکبری', province: 'کاپیسا', school: 'مکتب مرکزی', result: 'ناکام', score: 189 },
    { id: 16, name: 'فریده نوری', province: 'مزار شریف', school: 'مکتب حافظ', result: 'کامیاب', score: 295 },
    { id: 17, name: 'سمیع الله رحمانی', province: 'بدخشان', school: 'مکتب کوهستان', result: 'ناکام', score: 156 },
    { id: 18, name: 'گلالای امینی', province: 'تخار', school: 'مکتب امید', result: 'کامیاب', score: 268 },
    { id: 19, name: 'امیر خان مسعودی', province: 'کندز', school: 'مکتب پیشرفت', result: 'ناکام', score: 198 },
    { id: 20, name: 'نازنین فاطمی', province: 'لغمان', school: 'مکتب نور', result: 'کامیاب', score: 283 },
    { id: 21, name: 'یوسف خالقی', province: 'لوگر', school: 'مکتب دانش', result: 'ناکام', score: 172 },
    { id: 22, name: 'شیما رحمتی', province: 'پروان', school: 'مکتب سپهر', result: 'کامیاب', score: 299 },
    { id: 23, name: 'توحید سعیدی', province: 'بغلان', school: 'مکتب آینده', result: 'ناکام', score: 205 },
    { id: 24, name: 'مینا حق‌بیگ', province: 'سرپل', school: 'مکتب زهرا', result: 'کامیاب', score: 271 },
  ];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '⇅';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const filteredData = useMemo(() => {
    const effectiveSearchTerm = (searchTerm || navSearchQuery).trim();
    const normalizedSearchTerm = effectiveSearchTerm.toLowerCase();
    let data = sampleData.filter((item) => {
      const searchableValues = [
        item.id,
        item.name,
        item.province,
        item.school,
        item.result,
        item.score,
      ];
      const matchesSearch = !normalizedSearchTerm || searchableValues.some((value) =>
        String(value).toLowerCase().includes(normalizedSearchTerm)
      );
      const matchesProvince = !provinceFilter || item.province === provinceFilter;
      const matchesResult = !resultFilter || item.result === resultFilter;
      return matchesSearch && matchesProvince && matchesResult;
    });

    if (sortConfig.key) {
      data = [...data].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [searchTerm, navSearchQuery, provinceFilter, resultFilter, sortConfig]);

  const hasActiveFilters = searchTerm || provinceFilter || resultFilter;

  const clearFilters = () => {
    setSearchTerm('');
    setProvinceFilter('');
    setResultFilter('');
    setSortConfig({ key: 'score', direction: 'desc' });
  };

  const handleSchoolClick = (schoolName, province) => {
    // Navigate to school detail page with school information
    navigate('/school-detail', { 
      state: { 
        schoolName, 
        province 
      } 
    });
  };

  const handleProvinceClick = (provinceFaName) => {
    const provinceNameToKeyMap = {
      'کابل': 'Kabul',
      'هرات': 'Herat',
      'بلخ': 'Balkh',
      'قندهار': 'Kandahar',
      'ننگرهار': 'Nangarhar',
      'غزنی': 'Ghazni',
      'بدخشان': 'Badakhshan',
      'تخار': 'Takhar',
      'کندز': 'Kunduz',
      'جوزجان': 'Jawzjan',
      'فاریاب': 'Faryab',
      'بادغیس': 'Badghis',
      'نیمروز': 'Nimroz',
      'نيمروز': 'Nimroz',
      'فراه': 'Farah',
      'کنر': 'Kunar',
      'نورستان': 'Nuristan',
      'خوست': 'Khost',
      'پکتیا': 'Paktya',
      'پکتیکا': 'Paktika',
      'زابل': 'Zabul',
      'هلمند': 'Hilmand',
      'ارزگان': 'Uruzgan',
      'پنجشیر': 'Panjshayr',
      'لغمان': 'Laghman',
      'لوگر': 'Logar',
      'کاپیسا': 'Kapisa',
      'وردک': 'Wardak',
      'بامیان': 'Bamyan',
      'پروان': 'Parwan',
      'سرپل': 'Sari Pul',
      'غور': 'Ghor',
      'بغلان': 'Baghlan',
      'سمنگان': 'Samangan',
      'دایکندی': 'Daykundi',
    };

    const provinceKey = provinceNameToKeyMap[provinceFaName];
    if (!provinceKey) {
      navigate('/province-analysis');
      return;
    }

    navigate(`/province-analysis?province=${encodeURIComponent(provinceKey)}`);
  };

  const handleStudentClick = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">جستجوی داده‌ها</h1>
          <p className="text-gray-600 text-base sm:text-lg">جستجو و فیلتر نتایج کانکور بر اساس نام، ولایت و نتیجه</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            {/* Search Input */}
            <div className="flex-1 w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو بر اساس آی‌دی، نام، ولایت، مکتب، نتیجه یا نمره..."
                  value={searchTerm || navSearchQuery}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Province Filter */}
            <div className="w-full lg:w-52">
              <select
                value={provinceFilter}
                onChange={(e) => setProvinceFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-shadow"
              >
                <option value="">همه ولایت‌ها</option>
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </div>

            {/* Result Filter */}
            <div className="w-full lg:w-44">
              <select
                value={resultFilter}
                onChange={(e) => setResultFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-shadow"
              >
                <option value="">همه نتایج</option>
                <option value="کامیاب">کامیاب</option>
                <option value="ناکام">ناکام</option>
              </select>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="w-full lg:w-auto px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
              >
                پاک کردن فیلترها
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-3 sm:mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            نمایش <span className="font-semibold text-gray-900">{filteredData.length}</span> از{' '}
            <span className="font-semibold text-gray-900">{sampleData.length}</span> رکورد
          </p>
        </div>



        {/* Table */}
        <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className=" bg-gradient-to-br from-green-100 to-sky-100-200">
                <tr>
                  
                  <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 w-16">ردیف</th>
                  <th
                    onClick={() => handleSort('id')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      آی دی
                      <span className="text-gray-400 text-xs">{getSortIcon('id')}</span>
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort('name')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      نام
                      <span className="text-gray-400 text-xs">{getSortIcon('name')}</span>
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort('province')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      ولایت
                      <span className="text-gray-400 text-xs">{getSortIcon('province')}</span>
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort('school')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      مکتب
                      <span className="text-gray-400 text-xs">{getSortIcon('school')}</span>
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort('result')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      نتیجه
                      <span className="text-gray-400 text-xs">{getSortIcon('result')}</span>
                    </span>
                  </th>
                  <th
                    onClick={() => handleSort('score')}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-right text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                  >
                    <span className="inline-flex items-center gap-2">
                      نمره
                      <span className="text-gray-400 text-xs">{getSortIcon('score')}</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50 transition-colors group"
                  >
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-500">{index + 1}</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-700 font-medium tabular-nums">{item.id}</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                      <button
                        onClick={() => handleStudentClick(item)}
                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors duration-200 font-medium text-right w-full"
                        title={`مشاهده نتیجه ${item.name}`}
                      >
                        {item.name}
                      </button>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                      <button
                        onClick={() => handleProvinceClick(item.province)}
                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors duration-200 font-medium text-right w-full"
                        title={`مشاهده جزئیات ولایت ${item.province}`}
                      >
                        {item.province}
                      </button>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                      <button
                        onClick={() => handleSchoolClick(item.school, item.province)}
                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors duration-200 font-medium text-right w-full"
                        title={`مشاهده جزئیات ${item.school}`}
                      >
                        {item.school}
                      </button>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          item.result === 'کامیاب'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.result}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-900 font-medium tabular-nums">{item.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredData.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-gray-600 font-medium">هیچ نتیجه‌ای یافت نشد</p>
              <p className="text-gray-400 text-sm mt-1">لطفاً فیلترها را تغییر دهید</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Result Modal */}
      <StudentResultModal
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default DataSearchPage;
