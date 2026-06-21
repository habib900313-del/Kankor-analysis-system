import React, { createContext, useState, useContext } from 'react';

// Create the context
const FilterContext = createContext();

// Create provider component
export const FilterProvider = ({ children }) => {
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');

  const years = [
    { value: '', label: 'انتخاب سال' },
    { value: '2023', label: '۱۴۰۲' },
    { value: '2022', label: '۱۴۰۱' },
    { value: '2021', label: '۱۴۰۰' },
    { value: '2020', label: '۱۳۹۹' },
    { value: '2019', label: '۱۳۹۸' },
  ];

  const provinces = [
    { value: '', label: 'انتخاب ولایت' },
    { value: 'kabul', label: 'کابل' },
    { value: 'herat', label: 'هرات' },
    { value: 'mazar', label: 'مزار شریف' },
    { value: 'kandahar', label: 'قندهار' },
    { value: 'nangarhar', label: 'ننگرهار' },
    { value: 'badakhshan', label: 'بدخشان' },
    { value: 'baghlan', label: 'بغلان' },
    { value: 'balkh', label: 'بلخ' },
    { value: 'bamyan', label: 'بامیان' },
    { value: 'daykundi', label: 'داکندی' },
    { value: 'farah', label: 'فراه' },
    { value: 'faryab', label: 'فاریاب' },
    { value: 'ghazni', label: 'غزنی' },
    { value: 'ghor', label: 'غور' },
    { value: 'helmand', label: 'هلمند' },
    { value: 'jowzjan', label: 'جوزجان' },
    { value: 'kapisa', label: 'کاپیسا' },
    { value: 'khost', label: 'خوست' },
    { value: 'kunar', label: 'کونار' },
    { value: 'kunduz', label: 'کندوز' },
    { value: 'laghman', label: 'لغمان' },
    { value: 'logar', label: 'لوگر' },
    { value: 'nimroz', label: 'نیمروز' },
    { value: 'nuristan', label: 'نورستان' },
    { value: 'paktya', label: 'پکتیا' },
    { value: 'paktyka', label: 'پکتیکا' },
    { value: 'panjshir', label: 'پنجشیر' },
    { value: 'parwan', label: 'پروان' },
    { value: 'samangan', label: 'سمنگان' },
    { value: 'sar-e-pul', label: 'سرپل' },
    { value: 'takhar', label: 'تخار' },
    { value: 'uruzgan', label: 'اروزگان' },
    { value: 'wardak', label: 'وردک' },
    { value: 'zabul', label: 'زابل' },
  ];

  const value = {
    selectedYear,
    setSelectedYear,
    selectedProvince,
    setSelectedProvince,
    years,
    provinces,
  };

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};

// Custom hook to use the filter context
export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};

export default FilterContext;
