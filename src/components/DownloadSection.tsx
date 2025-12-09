import { Download, Laptop, Monitor, Terminal, Code, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

const platforms = [
  {
    name: 'Windows',
    icon: Monitor,
    extension: '.exe',
    description: 'Windows 10/11 (x64)',
    gradient: 'from-blue-500 to-cyan-500',
    shadow: 'shadow-blue-500/25',
  },
  {
    name: 'macOS',
    icon: Laptop,
    extension: '.dmg',
    description: 'macOS 11+ (Intel & Apple Silicon)',
    gradient: 'from-purple-500 to-pink-500',
    shadow: 'shadow-purple-500/25',
  },
  {
    name: 'Linux',
    icon: Terminal,
    extension: '.AppImage',
    description: 'Ubuntu, Fedora, Debian (x64)',
    gradient: 'from-orange-500 to-yellow-500',
    shadow: 'shadow-orange-500/25',
  },
];

const requirements = [
  { text: 'VS Code 1.106.1+', icon: Code },
  { text: 'GitHub Copilot subscription', icon: Sparkles },
  { text: 'Controller for GitHub Copilot', icon: CheckCircle2 },
];

export function DownloadSection() {
  return (
    <section id="download" className="py-16 md:py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm mb-6">
            <Download className="w-4 h-4 text-purple-400" />
            <span>Free & Open Source</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Get Started</span>
            <br />
            <span className="text-white">in Minutes</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
            Download Remote Pilot for your platform and start coding from anywhere
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 text-center transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Hover glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${platform.gradient} rounded-xl flex items-center justify-center shadow-lg ${platform.shadow} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{platform.name}</h3>
                <p className="text-white/60 mb-6">{platform.description}</p>
                <button className={`w-full px-4 py-3 bg-gradient-to-r ${platform.gradient} text-white font-semibold rounded-xl hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${platform.shadow}`}>
                  <Download className="w-4 h-4" />
                  Download {platform.extension}
                </button>
              </div>
            );
          })}
        </div>

        {/* VS Code Extension */}
        <div className="relative p-8 md:p-12 rounded-2xl text-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 border border-blue-500/30 group">
          {/* Animated shine effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </div>
          
          {/* Floating orbs */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          
          <div className="relative">
            {/* VS Code icon using Lucide */}
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/50">
              <Code className="w-10 h-10 text-white" />
            </div>
            
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500 text-white text-xs font-semibold mb-4 shadow-lg shadow-blue-500/30">
              Step 1 — Required
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Install the VS Code Extension
            </h3>
            <p className="text-blue-200/70 mb-8 max-w-xl mx-auto">
              GitHub Copilot Controller exposes your Copilot session via WebSocket. Install it in VS Code first to enable remote connections.
            </p>
            <a 
              href="https://marketplace.visualstudio.com/items?itemName=YuxiLabs.copilot-controller" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl"
            >
              <Code className="w-5 h-5" />
              Open VS Code Marketplace
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Requirements */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm uppercase tracking-wider mb-6 font-medium">Requirements</p>
          <div className="flex flex-wrap justify-center gap-4">
            {requirements.map((req, index) => {
              const Icon = req.icon;
              return (
                <div key={index} className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white/80 text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  <Icon className="w-4 h-4 text-purple-400" />
                  {req.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

