import React, { useState } from 'react';
import { resolveIcon } from '../utils/iconMap';

const SettingsPage = () => {
  const [systemName, setSystemName] = useState('سیستم تحلیل نتایج کانکور');
  const [language, setLanguage] = useState('fa');
  const [darkMode, setDarkMode] = useState(false);
  const [defaultYear, setDefaultYear] = useState('1403');
  const [recordsPerPage, setRecordsPerPage] = useState('20');
  const [userName, setUserName] = useState('مدیر سیستم');
  const [userEmail, setUserEmail] = useState('admin@kankor.af');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showSuccessError, setShowSuccessError] = useState(true);

  const handleReset = () => {
    setSystemName('سیستم تحلیل نتایج کانکور');
    setLanguage('fa');
    setDarkMode(false);
    setDefaultYear('1403');
    setRecordsPerPage('20');
    setNotificationsEnabled(true);
    setShowSuccessError(true);
  };

  const Toggle = ({ checked, onChange, label }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 ${
        checked ? 'bg-blue-600' : 'bg-gray-300'
      }`}
      aria-label={label}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const Card = ({ children, title, icon }) => (
    <div className="relative bg-gradient-to-br from-white to-sky-100 rounded-2xl shadow-md border border-gray-100 p-5 sm:p-6 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="flex items-center gap-3 mb-5">
        {React.createElement(resolveIcon(icon), { className: 'w-5 h-5 text-gray-700' })}
        <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );

  const FieldLabel = ({ children }) => (
    <label className="block text-sm font-semibold text-gray-700 mb-1.5">{children}</label>
  );

  const Input = (props) => (
    <input
      {...props}
      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm"
    />
  );

  const Select = (props) => (
    <select
      {...props}
      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm appearance-none"
    />
  );

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تنظیمات</h1>
          <p className="text-gray-600 text-base sm:text-lg">تنظیمات سیستم و پیکربندی‌ها</p>
        </div>

        {/* Settings Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* 1. General Settings */}
          <Card title="تنظیمات عمومی" icon="⚙️">
            <div>
              <FieldLabel>نام سیستم</FieldLabel>
              <Input
                type="text"
                value={systemName}
                onChange={(e) => setSystemName(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel>زبان</FieldLabel>
              <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="fa">فارسی</option>
                <option value="en">English</option>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">حالت نمایش</span>
              <div className="flex items-center gap-3">
                <span className={`text-sm ${!darkMode ? 'font-bold text-blue-700' : 'text-gray-500'}`}>روشن</span>
                <Toggle checked={darkMode} onChange={setDarkMode} label="حالت نمایش" />
                <span className={`text-sm ${darkMode ? 'font-bold text-blue-700' : 'text-gray-500'}`}>تاریک</span>
              </div>
            </div>
          </Card>

          {/* 2. Data Settings */}


          {/* 3. User Section */}
          <Card title="اطلاعات کاربر" icon="👤">
            <div>
              <FieldLabel>نام کاربر</FieldLabel>
              <Input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel>ایمیل</FieldLabel>
              <Input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
              />
            </div>
            <div className="pt-1">
              <button
                type="button"
                className="w-full px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm"
              >
                ویرایش اطلاعات
              </button>
            </div>
          </Card>

          {/* 4. Notifications Section */}
          <Card title="اعلان‌ها" icon="🔔">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">فعال/غیرفعال اعلان‌ها</span>
              <Toggle
                checked={notificationsEnabled}
                onChange={setNotificationsEnabled}
                label="فعال/غیرفعال اعلان‌ها"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">پیام موفقیت/خطا</span>
              <Toggle
                checked={showSuccessError}
                onChange={setShowSuccessError}
                label="پیام موفقیت/خطا"
              />
            </div>
          </Card>
        </div>

        {/* 5. Save Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="px-10 py-3.5 rounded-2xl bg-emerald-600 text-white text-base font-bold hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 focus:ring-4 focus:ring-emerald-300 focus:outline-none shadow-md"
          >
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
