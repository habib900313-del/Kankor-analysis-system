import React from 'react';

const ExecutiveInsights = () => {
  const insights = [
    {
      type: 'alert',
      title: 'Efficiency Alert',
      content: 'Province Bamyan shows 12.8% score efficiency despite lower participation rates—suggesting a high-quality pedagogical concentration.'
    },
    {
      type: 'driver',
      title: 'Critical Drivers',
      points: [
        'Urban-to-Rural score gap has narrowed by 2.4% this cycle.',
        'Medical faculty applications hit an 8-year density peak.',
        'School Tier-A results correlate 0.89 with Faculty 1 placement.'
      ]
    }
  ];

  return (
    <section className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-xl p-8 h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-primary text-xl">✨</span>
        <h4 className="font-headline font-bold text-primary">Executive Insights</h4>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Alert Card */}
        <div className="p-4 bg-white/60 rounded-lg border-l-4 border-tertiary">
          <h5 className="text-[11px] font-bold text-tertiary uppercase tracking-wider mb-1">
            {insights[0].title}
          </h5>
          <p className="text-sm leading-relaxed text-secondary italic font-medium">
            "{insights[0].content}"
          </p>
        </div>

        {/* Drivers Section */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-primary uppercase">
            {insights[1].title}
          </h5>
          {insights[1].points.map((point, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-indigo-300 mt-1.5"></div>
              <p className="text-sm text-secondary">{point}</p>
            </div>
          ))}
        </div>

        {/* Expand Button */}
        <button className="w-full py-4 border-2 border-primary/10 rounded-xl text-primary font-bold text-xs hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
          Expand Qualitative Narratives
          <span className="text-sm">→</span>
        </button>
      </div>
    </section>
  );
};

export default ExecutiveInsights;
