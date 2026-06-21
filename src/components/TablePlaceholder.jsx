import React from 'react';

const TablePlaceholder = () => {
  const sampleData = [
    { name: 'احمد محمدی', province: 'کابل', school: 'لیسه عالی رضا', result: 'کامیاب' },
    { name: 'فاطمه حسینی', province: 'هرات', school: 'لایسه امیر علی‌شیر نوایی', result: 'کامیاب' },
    { name: 'علی رضایی', province: 'مزار', school: 'لایسه حافظ', result: 'ناکام' },
    { name: 'مریم کریمی', province: 'قندهار', school: 'لایسه نادریا', result: 'کامیاب' },
    { name: 'محمد صالحی', province: 'بلخ', school: 'لایسه فردوسی', result: 'ناکام' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-8">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-medium text-gray-900">جدول نتایج دانش‌آموزان</h3>
        <div className="w-8 h-8 bg-purple-50 rounded-xl flex items-center justify-center">
          <span className="text-purple-600">📋</span>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-right py-4 px-6 font-medium text-gray-600 text-sm">نام</th>
              <th className="text-right py-4 px-6 font-medium text-gray-600 text-sm">ولایت</th>
              <th className="text-right py-4 px-6 font-medium text-gray-600 text-sm">مکتب</th>
              <th className="text-right py-4 px-6 font-medium text-gray-600 text-sm">نتیجه</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, index) => (
              <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6 text-gray-900 font-medium">{row.name}</td>
                <td className="py-4 px-6 text-gray-600">{row.province}</td>
                <td className="py-4 px-6 text-gray-600">{row.school}</td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    row.result === 'کامیاب' 
                      ? 'bg-green-50 text-green-700 border border-green-200' 
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {row.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablePlaceholder;
