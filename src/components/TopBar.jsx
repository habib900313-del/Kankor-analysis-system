import React, { useState } from 'react';

const TopBar = ({ onMenuClick }) => {
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');

  const years = [
    { value: '', label: 'انتخاب سال' },
    { value: '2023', label: '۱۴۰۲' },
    { value: '2022', label: '۱۴۰۱' },
    { value: '2021', label: '۱۴۰۰' },
  ];

  const provinces = [
    { value: '', label: 'انتخاب ولایت' },
    { value: 'kabul', label: 'کابل' },
    { value: 'herat', label: 'هرات' },
    { value: 'mazar', label: 'مزار شریف' },
    { value: 'kandahar', label: 'قندهار' },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
      <div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
            aria-label="باز کردن منو"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
            سیستم تحلیل نتایج کانکور
          </h1>
        </div>

        <div className="flex items-center flex-wrap gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm font-medium text-gray-600 hidden sm:inline">
              سال:
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              {years.map((year) => (
                <option key={year.value} value={year.value}>
                  {year.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm font-medium text-gray-600 hidden sm:inline">
              ولایت:
            </label>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              {provinces.map((province) => (
                <option key={province.value} value={province.value}>
                  {province.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
