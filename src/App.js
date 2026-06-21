import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import all page components
import SimpleDashboardPage from './pages/SimpleDashboardPage';
import DataSearchPage from './pages/DataSearchPage';
import GeographicAnalysisPage from './pages/GeographicAnalysisPage';
import UniversityAnalysisPage from './pages/UniversityAnalysisPage';
import SchoolAnalysisPage from './pages/SchoolAnalysisPage';
import SchoolDetailPage from './pages/SchoolDetailPage';
import FacultyDepartmentAnalysisPage from './pages/FacultyDepartmentAnalysisPage';
import TimeAnalysisPage from './pages/TimeAnalysisPage';
import SettingsPage from './pages/SettingsPage';
import ProvinceAnalysisPage from './pages/ProvinceAnalysisPage';
import GenderAnalysisPage from './pages/GenderAnalysisPage';
import AdminPanelPage from './pages/AdminPanelPage';

// Import components
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="h-screen bg-gray-50">
        {/* Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-0">
          <main className="flex-1 overflow-y-auto pt-16">
            <div className="p-4 sm:p-6 lg:p-8 min-h-full">
              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/" element={<SimpleDashboardPage />} />
                  <Route path="/data-search" element={<DataSearchPage />} />
                  <Route path="/geographic-analysis" element={<GeographicAnalysisPage />} />
                  <Route path="/province-analysis" element={<ProvinceAnalysisPage />} />
                  <Route path="/gender-analysis" element={<GenderAnalysisPage />} />
                  <Route path="/university-analysis" element={<UniversityAnalysisPage />} />
                  <Route path="/school-analysis" element={<SchoolAnalysisPage />} />
                  <Route path="/school-detail" element={<SchoolDetailPage />} />
                  <Route path="/faculty-department-analysis" element={<FacultyDepartmentAnalysisPage />} />
                  <Route path="/time-analysis" element={<TimeAnalysisPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/admin" element={<AdminPanelPage />} />
                </Routes>
              </div>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
