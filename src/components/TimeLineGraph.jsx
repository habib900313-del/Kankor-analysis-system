import React from 'react';

const TimeLineGraph = ({ data }) => {
  return (
    <div className="font-[Vazirmatn] direction-rtl bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          گراف تحلیل زمانی کانکور
        </h2>

        <p className="text-sm text-gray-600 mt-2">
          روند اشتراک، کامیابی، ناکامی و نرخ قبولی در سال‌های مختلف
        </p>
      </div>

      {/* Chart */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[800px] h-[420px] relative">

          {/* Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {[1,2,3,4,5,6].map((i) => (
              <div
                key={i}
                className="border-t border-dashed border-gray-200"
              ></div>
            ))}
          </div>

          <svg
            viewBox="0 0 800 400"
            className="w-full h-full"
          >

            {/* اشتراک کننده ها*/}
            <polyline
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              points="50,300 180,250 320,190 460,170 620,120 750,90"
            />

            {/* کامیاب */}
            <polyline
              fill="none"
              stroke="#16a34a"
              strokeWidth="4"
              points="50,320 180,290 320,240 460,220 620,180 750,150"
            />

            {/* ناکام */}
            <polyline
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              points="50,250 180,240 320,220 460,210 620,200 750,180"
            />

            {/* نرخ */}
            <polyline
              fill="none"
              stroke="#7c3aed"
              strokeWidth="4"
              points="50,330 180,300 320,270 460,240 620,210 750,190"
            />

            {/* Dots */}

            {/* اشتراک */}
            {[300,250,190,170,120,90].map((y, i) => (
              <circle
                key={i}
                cx={[50,180,320,460,620,750][i]}
                cy={y}
                r="6"
                fill="#2563eb"
              />
            ))}

            {/* کامیاب */}
            {[320,290,240,220,180,150].map((y, i) => (
              <circle
                key={i}
                cx={[50,180,320,460,620,750][i]}
                cy={y}
                r="6"
                fill="#16a34a"
              />
            ))}

            {/* ناکام */}
            {[250,240,220,210,200,180].map((y, i) => (
              <circle
                key={i}
                cx={[50,180,320,460,620,750][i]}
                cy={y}
                r="6"
                fill="#ef4444"
              />
            ))}

            {/* نرخ */}
            {[330,300,270,240,210,190].map((y, i) => (
              <circle
                key={i}
                cx={[50,180,320,460,620,750][i]}
                cy={y}
                r="6"
                fill="#7c3aed"
              />
            ))}

          </svg>

          {/* Years */}
          <div className="absolute bottom-0 left-0 w-full flex justify-between px-10 text-sm text-gray-600 font-medium">
            <span>۱۳۹۸</span>
            <span>۱۳۹۹</span>
            <span>۱۴۰۰</span>
            <span>۱۴۰۱</span>
            <span>۱۴۰۲</span>
            <span>۱۴۰۳</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-8">

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-600"></div>
          <span className="text-sm text-gray-700">
            اشتراک
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-600"></div>
          <span className="text-sm text-gray-700">
            کامیاب
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500"></div>
          <span className="text-sm text-gray-700">
            ناکام
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-violet-600"></div>
          <span className="text-sm text-gray-700">
            نرخ قبولی
          </span>
        </div>

      </div>
    </div>
  );
};

export default TimeLineGraph;
