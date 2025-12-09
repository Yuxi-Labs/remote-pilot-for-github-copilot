import { Github, Twitter, Heart, Zap, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand - Full width on mobile */}
          <div className="col-span-2 text-center md:text-left">
            <a href="#" className="inline-flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-all duration-300">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white">
                Remote <span className="gradient-text">Pilot</span>
              </span>
            </a>
            <p className="text-white/60 text-sm max-w-sm mx-auto md:mx-0 mb-6">
              Chat with GitHub Copilot from anywhere. Connect to your VS Code session remotely and code without limits.
            </p>
            <div className="flex justify-center md:justify-start gap-3">
              <a
                href="https://github.com/Yuxi-Labs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 text-white/60 hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 text-white/60 hover:text-white rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              Product
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-white/60 hover:text-purple-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Features
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-white/60 hover:text-purple-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  How It Works
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#download" className="text-white/60 hover:text-purple-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Download
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://github.com/Yuxi-Labs/remote-pilot-for-github-copilot/releases" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-purple-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Releases
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="https://github.com/Yuxi-Labs/remote-pilot-for-github-copilot" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-pink-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  GitHub Repo
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://github.com/Yuxi-Labs/vscode-github-copilot-controller" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-pink-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Controller for GitHub Copilot
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://github.com/Yuxi-Labs/github-copilot-remote-pilot-desktop" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-pink-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Desktop Client
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://github.com/Yuxi-Labs/remote-pilot-for-github-copilot/issues" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-pink-400 transition-colors duration-200 text-sm flex items-center gap-1 group">
                  Report Issue
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p className="text-white/40 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" /> by Yuxi Labs
            </p>
            <p className="text-white/40 text-sm">
              © {currentYear} Open source under MIT License
            </p>
            <p className="text-white/40 text-xs">
              Not affiliated with GitHub or Microsoft
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}






