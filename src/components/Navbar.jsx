import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [analysisDropdownOpen, setAnalysisDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const mainMenuItems = [
    { id: 'dashboard', label: 'داشبورد', path: '/' },
    { id: 'dataSearch', label: 'جستجوی داده‌ها', path: '/data-search' },
    { id: 'settings', label: 'تنظیمات', path: '/settings' },
  ];

  const analysisMenuItems = [
    { id: 'geographicAnalysis', label: 'تحلیل جغرافیایی', path: '/geographic-analysis' },
    { id: 'provinceAnalysis', label: 'تحلیل نسبت به ولایات', path: '/province-analysis' },
    { id: 'genderAnalysis', label: 'تحلیل نسبت به جنسیت', path: '/gender-analysis' },
    { id: 'universityAnalysis', label: 'تحلیل پوهنتون‌ها', path: '/university-analysis' },
    { id: 'schoolAnalysis', label: 'تحلیل مکاتب', path: '/school-analysis' },
    { id: 'facultyDepartmentAnalysis', label: 'تحلیل پوهنخی و دیپارتمنت', path: '/faculty-department-analysis' },
    { id: 'timeAnalysis', label: 'تحلیل زمانی', path: '/time-analysis' },
  ];

  const globalSearchTargets = [
    { path: '/', keywords: ['داشبورد', 'dashboard', 'خانه', 'home'] },
    { path: '/data-search', keywords: ['جستجو', 'داده', 'search', 'data', 'دانش آموز', 'محصل'] },
    { path: '/settings', keywords: ['تنظیمات', 'settings'] },
    { path: '/geographic-analysis', keywords: ['تحلیل جغرافیایی', 'جغرافیا', 'geographic', 'map', 'نقشه'] },
    { path: '/province-analysis', keywords: ['تحلیل نسبت به ولایات', 'ولایت', 'province', 'provinces'] },
    { path: '/gender-analysis', keywords: ['تحلیل نسبت به جنسیت', 'جنسیت', 'gender'] },
    { path: '/university-analysis', keywords: ['تحلیل پوهنتون', 'پوهنتون', 'دانشگاه', 'university'] },
    { path: '/school-analysis', keywords: ['تحلیل مکاتب', 'مکتب', 'مدرسه', 'school'] },
    { path: '/faculty-department-analysis', keywords: ['پوهنخی', 'دیپارتمنت', 'faculty', 'department'] },
    { path: '/time-analysis', keywords: ['تحلیل زمانی', 'زمان', 'سال', 'time', 'trend'] },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setAnalysisDropdownOpen(false);
  }, [location.pathname]);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  const handleSearchSubmit = () => {
    const normalizedQuery = searchQuery.trim();
    if (!normalizedQuery) {
      navigate('/');
      return;
    }

    const query = normalizedQuery.toLowerCase();
    const matchedTarget = globalSearchTargets.find((target) =>
      target.keywords.some((keyword) => keyword.toLowerCase().includes(query) || query.includes(keyword.toLowerCase()))
    );

    if (matchedTarget) {
      navigate(matchedTarget.path);
      return;
    }

    navigate(`/data-search?q=${encodeURIComponent(normalizedQuery)}`);
  };

  return (
    <>
      {/* Fixed Top Navbar */}
      <nav className="font-[Vazirmatn] fixed top-0 left-0 right-0 bg-white shadow-md border-b border-gray-200 z-50">
        <div className="max-w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Right Side - Logo and Title */}
            <div className="flex items-center space-x-reverse space-x-4">
              <div className="flex items-center space-x-reverse space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                  سیستم تحلیل نتایج کانکور
                </h1>
              </div>
            </div>

            {/* Center - Desktop Navigation Menu */}
            <div className="hidden lg:flex items-center space-x-reverse space-x-1">
              {mainMenuItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              
              {/* Analysis Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setAnalysisDropdownOpen(!analysisDropdownOpen)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-reverse space-x-1 ${
                    analysisMenuItems.some(item => location.pathname === item.path)
                      ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span>تحلیل‌ها</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${analysisDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                {analysisDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {analysisMenuItems.map((item) => (
                      <NavLink
                        key={item.id}
                        to={item.path}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm transition-colors ${
                            isActive
                              ? 'bg-blue-50 text-blue-700 font-medium'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                          }`
                        }
                        onClick={() => setAnalysisDropdownOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Left Side - User Actions */}
            <div className="flex items-center space-x-reverse space-x-3">
              {/* Search Input - Desktop */}
              <div className="hidden md:block">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="جستجو..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearchSubmit();
                      }
                    }}
                    className="w-48 lg:w-64 px-4 py-2 pr-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label="جستجو"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Back Button */}
              <button
                onClick={handleGoBack}
                className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors"
                title="برگشت به صفحه قبلی"
                aria-label="برگشت"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors"
                aria-label="منو"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="bg-white border-t border-gray-200">
            {/* Mobile Search */}
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearchSubmit();
                    }
                  }}
                  className="w-full px-4 py-2 pr-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                  aria-label="جستجو"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <div className="px-2 py-2 space-y-1">
              {mainMenuItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              
              {/* Mobile Analysis Section */}
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="px-3 py-2 text-sm font-medium text-gray-500">
                  صفحات تحلیلی
                </div>
                {analysisMenuItems.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block pr-6 py-2 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
