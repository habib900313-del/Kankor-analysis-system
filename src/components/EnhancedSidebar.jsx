import React from 'react';
import {
  HiOutlineAcademicCap,
  HiOutlineArrowDownTray,
  HiOutlineChartBar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentList,
  HiOutlineCog6Tooth,
  HiOutlineMap,
  HiOutlineUsers,
} from 'react-icons/hi2';

const EnhancedSidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Executive Summary', icon: HiOutlineChartBar, active: true },
    { id: 'demographics', label: 'Demographics', icon: HiOutlineUsers, active: false },
    { id: 'province', label: 'Province Insights', icon: HiOutlineMap, active: false },
    { id: 'subjects', label: 'Subject Performance', icon: HiOutlineChartBar, active: false },
    { id: 'trends', label: 'Trend Analysis', icon: HiOutlineChartBar, active: false },
    { id: 'faculty', label: 'Faculty Allocation', icon: HiOutlineAcademicCap, active: false },
    { id: 'socioeconomic', label: 'Socioeconomic Factors', icon: HiOutlineMap, active: false },
    { id: 'policy', label: 'Policy Impact', icon: HiOutlineClipboardDocumentList, active: false },
  ];

  return (
    <aside className="fixed right-0 top-16 h-full z-40 bg-slate-50 font-body text-sm tracking-tight w-72 flex flex-col border-l border-slate-100">
      {/* Header */}
      <div className="px-8 py-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
            <HiOutlineAcademicCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-headline font-extrabold text-xl text-indigo-900 leading-none">Kankor Insight Pro</h1>
            <p className="text-[10px] uppercase tracking-widest text-secondary mt-1">Academic Data Authority</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center px-4 py-3 transition-all duration-150 ${
              activePage === item.id
                ? 'text-indigo-700 font-semibold border-l-4 border-orange-500 bg-indigo-50/50'
                : 'text-slate-600 hover:bg-slate-100 group'
            }`}
          >
            <span className={`mr-3 text-lg ${
              activePage === item.id ? 'text-indigo-700' : 'text-slate-400 group-hover:text-indigo-900'
            }`}>
              <item.icon className="w-5 h-5" />
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className="p-6 mt-auto">
        <button className="w-full py-3 bg-primary-container text-white rounded-xl font-semibold shadow-lg shadow-primary-container/20 flex items-center justify-center gap-2 hover:scale-[0.98] transition-transform">
          <HiOutlineArrowDownTray className="w-4 h-4" />
          Download Report
        </button>
        <div className="mt-6 flex flex-col gap-2">
          <button className="flex items-center px-4 py-2 text-slate-500 text-xs hover:text-primary transition-colors">
            <HiOutlineCog6Tooth className="mr-2 w-4 h-4" />
            Settings
          </button>
          <button className="flex items-center px-4 py-2 text-slate-500 text-xs hover:text-primary transition-colors">
            <HiOutlineChatBubbleLeftRight className="mr-2 w-4 h-4" />
            Support
          </button>
        </div>
      </div>
    </aside>
  );
};

export default EnhancedSidebar;
