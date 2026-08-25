import { MOCK_WORKFLOW_STEPS } from '@/data/mockData';
import { ChevronRight, FileSpreadsheet, ShieldCheck, Cpu, Truck, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const getStepIcon = (code: string) => {
    switch (code) {
      case 'REPORT':
        return <FileSpreadsheet className="w-5 h-5 text-blue-600" />;
      case 'VERIFY':
        return <ShieldCheck className="w-5 h-5 text-amber-600" />;
      case 'ANALYZE':
        return <Cpu className="w-5 h-5 text-indigo-600" />;
      case 'RESPOND':
        return <Truck className="w-5 h-5 text-red-600" />;
      case 'RESOLVE':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-blue-600" />;
    }
  };

  const stepDelayClass = (idx: number) => {
    const delays = ['animation-delay-100', 'animation-delay-200', 'animation-delay-300', 'animation-delay-400', 'animation-delay-500'];
    return delays[idx] ?? '';
  };

  return (
    <section id="how-it-works" className="bg-white py-20 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-mono text-emerald-600">
            <span>OPERATIONAL WORKFLOW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How The Platform Operates
          </h2>
          <p className="text-slate-600 text-base">
            From initial citizen submission to final incident resolution — a streamlined 5-step lifecycle.
          </p>
        </div>

        {/* Workflow Diagram Banner */}
        <div className="animate-fade-in bg-slate-50 border border-slate-200 rounded-2xl p-6 lg:p-8 mb-12 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-bold text-slate-700 pb-6 border-b border-slate-200">
            <span className="text-slate-500">INCIDENT LIFECYCLE PIPELINE</span>
            <div className="flex items-center space-x-2 text-slate-500">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>Standard Operating Procedure (SOP)</span>
            </div>
          </div>

          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-6 relative">
            {MOCK_WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.code}
                className={`animate-fade-in-up ${stepDelayClass(idx)} relative flex flex-col justify-between`}
              >
                <div>
                  {/* Step Number */}
                  <div className="mb-3">
                    <span className="text-[10px] font-mono font-extrabold text-slate-400 tracking-widest">
                      STEP {String(item.step).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Step Code Badge & Icon */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-sm">
                        {getStepIcon(item.code)}
                      </div>
                      <span className="font-mono text-xs font-extrabold text-slate-800">
                        {item.code}
                      </span>
                    </div>
                    {idx < MOCK_WORKFLOW_STEPS.length - 1 && (
                      <ChevronRight className="hidden md:block w-5 h-5 text-slate-300" />
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-sm font-bold text-slate-800 mb-1">
                    {item.step}. {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60">
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200 shadow-sm">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
