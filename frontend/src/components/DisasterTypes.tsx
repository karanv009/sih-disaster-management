import { MOCK_DISASTER_CATEGORIES } from '@/data/mockData';
import { Waves, Zap, Wind, Flame, Mountain, CloudLightning, ShieldAlert } from 'lucide-react';

export default function DisasterTypes() {
  const getDisasterIcon = (iconName: string) => {
    switch (iconName) {
      case 'Waves':
        return <Waves className="w-6 h-6 text-blue-600" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-600" />;
      case 'Wind':
        return <Wind className="w-6 h-6 text-sky-600" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-red-600" />;
      case 'Mountain':
        return <Mountain className="w-6 h-6 text-emerald-600" />;
      case 'CloudLightning':
        return <CloudLightning className="w-6 h-6 text-indigo-600" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-slate-500" />;
    }
  };

  const getAlertBadgeColor = (level: string) => {
    switch (level) {
      case 'Critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'High':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Moderate':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <section id="disaster-types" className="bg-slate-50 py-20 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-red-600 shadow-sm">
            <span>HAZARD CATEGORIZATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Supported Disaster Classifications
          </h2>
          <p className="text-slate-600 text-base">
            Multi-hazard taxonomy configured to process reporting protocols for both natural and industrial emergencies.
          </p>
        </div>

        {/* Disaster Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {MOCK_DISASTER_CATEGORIES.map((disaster) => (
            <div
              key={disaster.id}
              className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 group-hover:bg-white group-hover:scale-110 transition-all duration-200">
                    {getDisasterIcon(disaster.iconName)}
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-1 rounded border font-semibold whitespace-nowrap ${getAlertBadgeColor(disaster.alertLevel)}`}>
                    {disaster.badgeText}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {disaster.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {disaster.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Threat Rating</span>
                <span className="font-bold text-slate-800">{disaster.alertLevel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Informational Disclaimer Banner */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 text-center max-w-2xl mx-auto shadow-sm">
          <p className="text-xs text-slate-500">
            <span className="font-semibold text-slate-800">Note:</span> Hazard categories shown are UI demonstration models. Live telemetry feeds will be integrated via Express REST API in Phase 2.
          </p>
        </div>

      </div>
    </section>
  );
}
