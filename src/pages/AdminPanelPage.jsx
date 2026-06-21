import React, { useState, useEffect } from 'react';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboard';
import FileUpload from '../components/FileUpload';
import Settings from '../components/Settings';

const AdminPanelPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [settings, setSettings] = useState({
    websiteName: 'سیستم تحلیل نتایج کانکور',
    defaultKankorYear: '1403',
    uploadDirectory: '/uploads/data',
    adminUsername: 'admin'
  });

  // Check authentication on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('adminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('adminAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
    localStorage.removeItem('adminAuthenticated');
  };

  const handleFileUpload = (file) => {
    setUploadedFiles(prev => [...prev, file]);
  };

  const handleRemoveFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('adminSettings', JSON.stringify(newSettings));
  };

  const getLastUpload = () => {
    if (uploadedFiles.length === 0) return null;
    return uploadedFiles[uploadedFiles.length - 1];
  };

  // Navigation component
  const Navigation = () => (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {settings.websiteName}
                </h1>
                <p className="text-sm text-gray-500">
                  پنل مدیریت
                </p>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-3 py-2 text-sm font-medium rounded-xl transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                داشبورد
              </button>
              <button
                onClick={() => setCurrentView('upload')}
                className={`px-3 py-2 text-sm font-medium rounded-xl transition-colors ${
                  currentView === 'upload'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                آپلود فایل
              </button>
              <button
                onClick={() => setCurrentView('settings')}
                className={`px-3 py-2 text-sm font-medium rounded-xl transition-colors ${
                  currentView === 'settings'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                تنظیمات
              </button>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            خروج
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200 py-3">
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                currentView === 'dashboard'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              داشبورد
            </button>
            <button
              onClick={() => setCurrentView('upload')}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                currentView === 'upload'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              آپلود فایل
            </button>
            <button
              onClick={() => setCurrentView('settings')}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                currentView === 'settings'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              تنظیمات
            </button>
          </div>
        </div>
      </div>
    </nav>
  );

  // If not authenticated, show login
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  // Render current view
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <AdminDashboard
            uploadedFiles={uploadedFiles}
            lastUpload={getLastUpload()}
            onLogout={handleLogout}
          />
        );
      case 'upload':
        return (
          <FileUpload
            onFileUpload={handleFileUpload}
            uploadedFiles={uploadedFiles}
            onRemoveFile={handleRemoveFile}
          />
        );
      case 'settings':
        return (
          <Settings
            onSaveSettings={handleSaveSettings}
            initialSettings={settings}
          />
        );
      default:
        return (
          <AdminDashboard
            uploadedFiles={uploadedFiles}
            lastUpload={getLastUpload()}
            onLogout={handleLogout}
          />
        );
    }
  };

  return (
    <div className="font-[Vazirmatn]" dir="rtl">
      <Navigation />
      {renderCurrentView()}
    </div>
  );
};

export default AdminPanelPage;
