import { ArrowRight, Download, Plug, MessageCircle, Check } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Download,
    title: 'Install Extension',
    description: 'Install "Controller for GitHub Copilot" from the VS Code Marketplace.',
    color: 'violet',
  },
  {
    number: '02',
    icon: Plug,
    title: 'Copy Connection',
    description: 'Run "Controller for GitHub Copilot: Copy Connection Info" from the command palette.',
    color: 'cyan',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Pair & Chat',
    description: 'Open Remote Pilot, paste connection info, pair your device, and start chatting.',
    color: 'emerald',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-20 px-4 bg-gradient-to-b from-black via-violet-950/5 to-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-mono text-cyan-400 tracking-widest">// GETTING STARTED</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-2">
            5 Minutes
          </h2>
          <p className="text-2xl md:text-3xl font-light text-gray-400 mb-6">
            to your first remote session
          </p>
          <p className="text-gray-500 max-w-lg mx-auto">
            No complicated setup. No servers to configure. Just install, connect, and code.
          </p>
        </div>

        {/* Steps - Horizontal on desktop */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-24 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-violet-500/50 via-cyan-500/50 to-emerald-500/50" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colorClasses = {
                violet: 'bg-violet-500/20 border-violet-500/50 text-violet-400',
                cyan: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400',
                emerald: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400',
              };
              const colors = colorClasses[step.color as keyof typeof colorClasses];
              
              return (
                <div key={index} className="relative text-center group">
                  {/* Step circle */}
                  <div className={`relative z-10 w-20 h-20 mx-auto mb-6 rounded-2xl ${colors} border-2 flex items-center justify-center transition-all group-hover:scale-110`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  {/* Step number */}
                  <div className="text-xs font-bold text-gray-600 mb-2 tracking-widest">{step.number}</div>
                  
                  {/* Content */}
                  <h3 className="headline-medium text-white mb-3">{step.title}</h3>
                  <p className="body-medium max-w-xs mx-auto">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Architecture Flow */}
        <div className="mt-20 p-8 rounded-2xl bg-white/5 border border-white/10">
          <p className="label-medium text-center text-gray-500 mb-6">How It Works Under The Hood</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 flex-wrap">
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-violet-500/10 border border-violet-500/30">
              <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-violet-300 font-mono text-sm font-medium">Remote Pilot</span>
            </div>
            
            <ArrowRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
            
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-300 font-mono text-sm font-medium">WebSocket</span>
            </div>
            
            <ArrowRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
            
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 font-mono text-sm font-medium">Controller for GitHub Copilot</span>
            </div>
            
            <ArrowRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
            
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-orange-500/10 border border-orange-500/30">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-orange-300 font-mono text-sm font-medium">GitHub Copilot</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

