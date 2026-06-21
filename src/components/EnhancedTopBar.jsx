import React, { useState } from 'react';
import { HiOutlineBell, HiOutlineClock, HiOutlineMagnifyingGlass } from 'react-icons/hi2';

const EnhancedTopBar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="flex items-center justify-between px-8 py-4 sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        <h2 className="font-headline font-black tracking-tighter text-indigo-900 text-xl">Executive Overview</h2>
        <div className="h-6 w-px bg-slate-200"></div>
        <div className="flex items-center text-secondary text-sm font-medium">
          <span>Academic Cycle 1402-1403</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative group">
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            <HiOutlineMagnifyingGlass className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search insights..."
            className="pr-10 pl-4 py-2 bg-transparent border-none focus:ring-0 text-sm font-label w-64 outline-none placeholder:text-slate-400"
          />
          <div className="absolute bottom-0 right-0 w-full h-[1px] bg-outline-variant group-focus-within:h-[2px] group-focus-within:bg-primary transition-all"></div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors relative">
            <HiOutlineBell className="w-5 h-5" />
            <span className="absolute top-2 left-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors">
            <HiOutlineClock className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-slate-200 mx-2"></div>
          
          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden xl:block">
              <p className="text-xs font-bold text-on-surface leading-tight">Dr. Amanullah Rahimi</p>
              <p className="text-[10px] text-secondary">Chief Data Officer</p>
            </div>
            <img
              alt="Academic Researcher Profile"
              className="w-10 h-10 rounded-xl object-cover shadow-sm ring-2 ring-white"
              src="https://picsum.photos/seed/researcher/100/100.jpg"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default EnhancedTopBar;
