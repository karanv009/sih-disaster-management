import { MOCK_CORE_PILLARS, MOCK_PLATFORM_FEATURES } from '@/data/mockData';
import { 
  FileText, 
  Activity, 
  ShieldAlert, 
  Radio, 
  Send, 
  MapPin, 
  Cpu, 
  BellRing, 
  Users, 
  BarChart3, 
  ArrowRight 
} from 'lucide-react';

export default function Features() {
  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'FileText':
        return <FileText className="w-6 h-6 text-blue-600" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-emerald-600" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-amber-600" />;
      case 'Radio':
        return <Radio className="w-6 h-6 text-red-600" />;
      default:
        return <Activity className="w-6 h-6 text-blue-600" />;
    }
  };

  const getFeatureIcon = (name: string) => {
    switch (name) {
      case 'Send':
        return <Send className="w-5 h-5 text-emerald-600" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-blue-600" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-indigo-600" />;
      case 'BellRing':
        return <BellRing className="w-5 h-5 text-red-600" />;
      case 'Users':
        return <Users className="w-5 h-5 text-amber-600" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-sky-600" />;
      default:
        return <Activity className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="features" className="bg-slate-50 py-20 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-xs font-mono text-blue-700">
            <span>CORE PLATFORM FUNCTIONALITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Platform. Complete Disaster Response.
          </h2>
          <p className="text-slate-600 text-base">
            Bridging the communication gap between citizens on the ground and disaster-management authorities in command centers.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {MOCK_CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 group-hover:border-slate-300 group-hover:scale-110 transition-all duration-200">
                  {getPillarIcon(pillar.iconName)}
                </div>
                <span className="font-mono text-2xl font-bold text-slate-300 group-hover:text-slate-400 transition-colors duration-200">
                  {pillar.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>


        {/* Detailed Platform Capabilities Header */}
        <div className="border-t border-slate-200 pt-16 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                Platform Features & Technical Capabilities
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Built for high availability, low latency, and intuitive emergency coordination.
              </p>
            </div>
            <span className="mt-4 md:mt-0 text-xs font-mono text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              Scope: Phase 1 Frontend Structure
            </span>
          </div>
        </div>

        {/* 6 Platform Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PLATFORM_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="group p-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 group-hover:scale-110 transition-transform duration-200">
                    {getFeatureIcon(feature.iconName)}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                    {feature.category}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-800 mb-2">
                  {feature.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Architecture Ready</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
