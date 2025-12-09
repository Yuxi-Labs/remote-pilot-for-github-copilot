import { Download, Github, Smartphone, ArrowRight, Sparkles } from 'lucide-react';
import screenshot from '/assets/images/rpgc-screenshot.png';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-16 bg-black overflow-hidden">
      {/* PS5-style glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-violet-600/30 via-violet-600/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-10 left-1/3 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute top-20 right-1/3 w-48 h-48 bg-pink-500/15 rounded-full blur-3xl" />
      
      <div className="relative max-w-5xl mx-auto text-center py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-violet-500/10 border border-violet-500/30 animate-pulse-glow">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm font-medium text-violet-300">Open Source & Free Forever</span>
        </div>

        {/* Main Heading - All white, powerful */}
        <h1 className="display-hero mb-6 text-white">
          GitHub Copilot,
          <br />
          Everywhere.
        </h1>

        {/* Subheading */}
        <p className="body-large max-w-2xl mx-auto mb-10">
          Chat with GitHub Copilot from your <span className="text-white font-medium">phone, tablet, or laptop</span>. 
          Agent mode, terminal, file browser—<span className="text-violet-400 font-medium">full remote access</span> to your VS Code workspace.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="#download" 
            className="group flex items-center gap-3 px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-lg shadow-lg shadow-violet-600/25 hover:shadow-violet-500/40 hover:scale-105 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Download Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href="https://github.com/Yuxi-Labs/remote-pilot-for-github-copilot" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-white font-semibold rounded-lg"
          >
            <Github className="w-5 h-5" />
            View on GitHub
          </a>
        </div>

        {/* Platform badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm mb-6">
          <span className="text-gray-500">Available on:</span>
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-medium">Windows</span>
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-medium">macOS</span>
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-medium">Linux</span>
        </div>
        
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <Smartphone className="w-4 h-4" />
          Mobile apps coming soon
        </p>

        {/* Screenshot - clean, no glow */}
        <div className="mt-20">
          <div className="rounded-xl overflow-hidden border border-white/10">
            <img 
              src={screenshot} 
              alt="Remote Pilot for GitHub Copilot Desktop App" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}





