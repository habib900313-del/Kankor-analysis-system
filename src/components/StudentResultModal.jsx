import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const StudentResultModal = ({ student, isOpen, onClose }) => {
  if (!isOpen || !student) return null;

  const resultRef = useRef();

  const isFemale = student.name.includes('فاطمه') || student.name.includes('مریم') || student.name.includes('زهرا') || student.name.includes('لیلا') || student.name.includes('سارا') || student.name.includes('نرگس') || student.name.includes('گلالای');
  
  // Generate sample additional data for student
  const studentData = {
    ...student,
    kankorId: `K${student.id.toString().padStart(6, '0')}`,
    university: student.result === 'کامیاب' ? 'پوهنتون کابل' : 'پوهنتون ننگرهار',
    faculty: student.result === 'کامیاب' ? 'پوهنخی طب' : 'پوهنخی ادبیات',
    department: student.result === 'کامیاب' ? 'دیپارتمنت عمومی طب' : 'دیپارتمنت زبان و ادبیات دری',
    nationalRank: student.result === 'کامیاب' ? Math.floor(Math.random() * 1000) + 1 : Math.floor(Math.random() * 5000) + 5000,
    correctPercentage: student.result === 'کامیاب' ? Math.floor(Math.random() * 20) + 70 : Math.floor(Math.random() * 30) + 40,
    kankorYear: '1403',
    gender: isFemale ? 'اناث' : 'ذکور'
  };

  const identityCards = [
    { label: 'نام کامل', value: student.name, accent: 'from-slate-100 to-blue-100' },
    { label: 'آی‌دی کانکور', value: studentData.kankorId, accent: 'from-blue-100 to-indigo-100' },
    { label: 'سال کانکور', value: studentData.kankorYear, accent: 'from-indigo-100 to-purple-100' },
    { label: 'ولایت', value: student.province, accent: 'from-emerald-100 to-cyan-100' },
    { label: 'مکتب', value: student.school, accent: 'from-amber-100 to-orange-100' },
    { label: 'جنسیت', value: studentData.gender, accent: 'from-rose-100 to-pink-100' },
  ];

  const getResultBadgeStyle = (result) => {
    switch (result) {
      case 'کامیاب':
        return 'border-black bg-white text-black';
      case 'ناکام':
        return 'border-black bg-gray-100 text-gray-800';
      case 'بی‌نتیجه':
        return 'border-black bg-gray-50 text-gray-700';
      default:
        return 'border-black bg-white text-black';
    }
  };

  const downloadPDF = async () => {
  const element = resultRef.current;

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    logging: false,
    letterRendering: true,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();

  const imgProps = pdf.getImageProperties(imgData);

  const pdfHeight =
    (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(
    imgData,
    "PNG",
    0,
    0,
    pdfWidth,
    pdfHeight
  );

  pdf.save(`نتیجه_کانکور_${student.name.replace(/\s+/g, '_')}_${studentData.kankorId}.pdf`);
};

const downloadImage = async () => {
  const element = resultRef.current;

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    logging: false,
    letterRendering: true,
  });

  const link = document.createElement("a");

  link.download = `نتیجه_کانکور_${student.name.replace(/\s+/g, '_')}_${studentData.kankorId}.png`;

  link.href = canvas.toDataURL();

  link.click();
};

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-gradient-to-br from-slate-900/85 via-gray-900/80 to-zinc-900/85 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Certificate Container */}
        <div 
          className="bg-gradient-to-br from-white via-slate-50 to-blue-50 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-300 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div ref={resultRef} className="font-[Vazirmatn]">
          {/* Certificate Header */}
          <div className="border-b border-slate-300 bg-gradient-to-r from-slate-100 via-white to-blue-100 p-8 text-center relative">
            <button
              onClick={onClose}
              className="absolute left-4 top-4 w-8 h-8 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors"
              aria-label="بستن"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <h1 className="text-3xl font-bold text-black mb-2">
              سیستم تحلیل نتایج کانکور
            </h1>
            <h2 className="text-xl font-bold text-black">
              نتیجه رسمی کانکور
            </h2>
            <div className="w-32 h-0.5 bg-black mx-auto mt-4"></div>
          </div>

          {/* Certificate Content */}
          <div className="p-6 sm:p-8 bg-gradient-to-b from-white/70 via-slate-50/70 to-blue-50/70">
            {/* Student Section */}
            <div className="mb-8">
              {/* Student Icon - Centered */}
              <div className="flex justify-center mb-6">
                <div className="w-40 h-40 rounded-full p-[2px] bg-gradient-to-br from-slate-200 via-blue-200 to-indigo-200 shadow-lg">
                  <div className="w-full h-full rounded-full border border-white/70 bg-white/90 backdrop-blur-[1px] flex items-center justify-center">
                  <svg className="w-20 h-20 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                </div>
              </div>

              {/* Student Details */}
              <div className="max-w-2xl mx-auto rounded-2xl p-[1px] bg-gradient-to-br from-slate-400 via-cyan-100 to-blue-100 shadow-sm">
                <div className="rounded-2xl bg-white/85 backdrop-blur-[1px] border border-white/70 p-6">
                  <h3 className="text-lg font-bold text-black mb-4 text-center">اطلاعات شخصی</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {identityCards.map((item) => (
                      <div key={item.label} className="text-center rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3">
                        <p className="text-gray-600 text-sm mb-2">{item.label}</p>
                        <p className="text-black font-bold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Information Section */}
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-400 via-cyan-100 to-blue-100 shadow-sm mb-8">
              <div className="rounded-2xl bg-white/85 backdrop-blur-[1px] border border-white/70 p-6">
                <h3 className="text-lg font-bold text-black mb-4 text-center">اطلاعات نتیجه</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3">
                    <p className="text-gray-600 text-sm mb-2">پوهنتون</p>
                    <p className="text-black font-bold">{studentData.university}</p>
                  </div>
                  <div className="text-center rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3">
                    <p className="text-gray-600 text-sm mb-2">پوهنخی</p>
                    <p className="text-black font-bold">{studentData.faculty}</p>
                  </div>
                  <div className="text-center rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3">
                    <p className="text-gray-600 text-sm mb-2">دیپارتمنت</p>
                    <p className="text-black font-bold">{studentData.department}</p>
                  </div>
                  <div className="text-center rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3">
                    <p className="text-gray-600 text-sm mb-2">وضعیت نتیجه</p>
                    <span className={`inline-block px-4 py-2 border-2 rounded-full text-sm font-bold ${getResultBadgeStyle(student.result)}`}>
                      {student.result}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Score Section */}
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-400 via-blue-50 to-emerald-100 shadow-sm mb-8">
              <div className="rounded-2xl bg-white/85 backdrop-blur-[1px] border border-white/70 p-6 text-center">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4">
                    <p className="text-gray-600 text-sm mb-2">نمره کانکور</p>
                    <p className="text-5xl font-black">{student.score}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4">
                    <p className="text-gray-600 text-sm mb-2">رتبه در افغانستان</p>
                    <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center mx-auto bg-white">
                      <p className="text-2xl font-black">{studentData.nationalRank}</p>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4">
                    <p className="text-gray-600 text-sm mb-2">جوابات صحیح</p>
                    <p className="text-5xl font-black">{studentData.correctPercentage}%</p>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-green-500 h-3 rounded-full"
                          style={{ width: `${studentData.correctPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code and Actions */}
            <div className="flex justify-between items-start gap-8">
              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={downloadPDF}
                  className="px-6 py-3 bg-white border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-colors text-sm"
                >
                  دانلود PDF
                </button>
                <button
                  onClick={downloadImage}
                  className="px-6 py-3 bg-white border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-colors text-sm"
                >
                  دانلود عکس
                </button>
              </div>

              {/* QR Code Placeholder */}
              <div className="text-left">
                <p className="text-gray-600 text-sm mb-2">تایید اعتبار</p>
                <div className="w-20 h-20 border border-gray-300 bg-gray-50 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v1m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Certificate Footer */}
          <div className="border-t border-slate-300 bg-gradient-to-r from-slate-100 via-white to-blue-100 p-4 text-center">
            <p className="text-xs text-gray-500">این سند به صورت الکترونیکی صادر شده و اعتبار آن از طریق کد QR قابل تایید میباشد</p>
          </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentResultModal;
