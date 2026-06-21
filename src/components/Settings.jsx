import React, { useState } from 'react';

const Settings = ({ onSaveSettings, initialSettings }) => {
  const [settings, setSettings] = useState({
    websiteName: initialSettings?.websiteName || 'سیستم تحلیل نتایج کانکور',
    defaultKankorYear: initialSettings?.defaultKankorYear || '1403',
    uploadDirectory: initialSettings?.uploadDirectory || '/uploads/data',
    adminUsername: initialSettings?.adminUsername || 'admin',
    ...initialSettings
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
    setSaveMessage('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage('');

    // Simulate API call
    setTimeout(() => {
      onSaveSettings(settings);
      setSaveMessage('تنظیمات با موفقیت ذخیره شد');
      setIsSaving(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  const kankorYears = ['۱۴۰۳', '۱۴۰۲', '۱۴۰۱', '۱۴۰۰', '۱۳۹۹'];

  return (
    <div className="font-[Vazirmatn] min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  سیستم تحلیل نتایج کانکور
                </h1>
                <p className="text-sm text-gray-500">
                  تنظیمات سیستم
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Settings Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            تنظیمات پنل مدیریت
          </h2>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Website Name */}
            <div>
              <label htmlFor="websiteName" className="block text-sm font-medium text-gray-700 mb-2">
                نام وب‌سایت
              </label>
              <input
                type="text"
                id="websiteName"
                name="websiteName"
                value={settings.websiteName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900"
                placeholder="نام وب‌سایت را وارد کنید"
              />
            </div>

            {/* Default Kankor Year */}
            <div>
              <label htmlFor="defaultKankorYear" className="block text-sm font-medium text-gray-700 mb-2">
                سال پیش‌فرض کانکور
              </label>
              <select
                id="defaultKankorYear"
                name="defaultKankorYear"
                value={settings.defaultKankorYear}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 bg-white"
              >
                {kankorYears.map(year => (
                  <option key={year} value={year}>
                    سال {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Upload Directory */}
            <div>
              <label htmlFor="uploadDirectory" className="block text-sm font-medium text-gray-700 mb-2">
                مسیر دایرکتوری آپلود
              </label>
              <input
                type="text"
                id="uploadDirectory"
                name="uploadDirectory"
                value={settings.uploadDirectory}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900"
                placeholder="/uploads/data"
              />
            </div>

            {/* Admin Username */}
            <div>
              <label htmlFor="adminUsername" className="block text-sm font-medium text-gray-700 mb-2">
                نام کاربری مدیر
              </label>
              <input
                type="text"
                id="adminUsername"
                name="adminUsername"
                value={settings.adminUsername}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900"
                placeholder="نام کاربری مدیر را وارد کنید"
              />
            </div>

            {/* Save Message */}
            {saveMessage && (
              <div className={`p-4 rounded-xl text-sm ${
                saveMessage.includes('موفقیت') 
                  ? 'bg-green-50 border border-green-200 text-green-700' 
                  : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {saveMessage}
              </div>
            )}

            {/* Save Button */}
            <button
              type="submit"
              disabled={isSaving}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSaving ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  در حال ذخیره...
                </>
              ) : (
                'ذخیره تنظیمات'
              )}
            </button>
          </form>
        </div>

        {/* Additional Settings Info */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            اطلاعات راهنما
          </h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">نام وب‌سایت</h4>
                <p className="text-sm text-gray-600">
                  نامی که در عنوان صفحات و هدر نمایش داده می‌شود
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">سال پیش‌فرض کانکور</h4>
                <p className="text-sm text-gray-600">
                  سالی که به عنوان پیش‌فرض در تحلیل‌ها استفاده می‌شود
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">مسیر دایرکتوری آپلود</h4>
                <p className="text-sm text-gray-600">
                  مسیری که فایل‌های آپلود شده در آن ذخیره می‌شوند
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">نام کاربری مدیر</h4>
                <p className="text-sm text-gray-600">
                  نام کاربری برای ورود به پنل مدیریت
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
