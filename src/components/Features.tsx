import { Wifi, Shield, Zap, MessageSquare, Terminal, FolderOpen } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Real-Time Streaming',
    description: 'Copilot responses stream word-by-word, exactly like in VS Code. No waiting for full responses.',
    color: 'violet',
  },
  {
    icon: Zap,
    title: 'All Copilot Modes',
    description: 'Agent, Ask, Edit, Plan—switch modes instantly. Full autonomy or targeted precision, it\'s your choice.',
    color: 'cyan',
  },
  {
    icon: Terminal,
    title: 'Run Commands',
    description: 'Open a terminal and run git, npm, or anything else. Full interactive shell, multiple tabs.',
    color: 'emerald',
  },
  {
    icon: FolderOpen,
    title: 'Browse & Edit Files',
    description: 'Navigate your project, read any file, make edits. Your entire workspace at your fingertips.',
    color: 'orange',
  },
  {
    icon: Shield,
    title: 'Secure Connection',
    description: 'Your code stays on your machine. Token auth, encrypted connections, no data stored on servers.',
    color: 'pink',
  },
  {
    icon: Wifi,
    title: 'Works Anywhere',
    description: 'Same WiFi, different network, mobile data—connect from anywhere with a simple URL.',
    color: 'amber',
  },
];

const colorClasses = {
  violet: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/30',
    text: 'text-violet-400',
    glow: 'group-hover:shadow-violet-500/20',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    glow: 'group-hover:shadow-emerald-500/20',
  },
  orange: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    glow: 'group-hover:shadow-orange-500/20',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    text: 'text-pink-400',
    glow: 'group-hover:shadow-pink-500/20',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    glow: 'group-hover:shadow-amber-500/20',
  },
};

export function Features() {
  return (
    <section id="features" className="py-16 md:py-20 px-4 bg-black relative">
      {/* Section divider */}
      <div className="divider-gradient w-full max-w-4xl mx-auto mb-24" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 mb-6">
            <Zap className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-300">Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Everything You Need
          </h2>
          <p className="text-xl md:text-2xl text-violet-300 font-light mb-6">
            for Remote Development
          </p>
          <p className="text-base md:text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            More than just chat. Full workspace access, terminal, and file browsing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = colorClasses[feature.color as keyof typeof colorClasses];
            return (
              <div
                key={index}
                className={`group p-8 rounded-xl card-elevated cursor-pointer ${colors.glow} group-hover:shadow-2xl`}
              >
                <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-6`}>
                  <Icon className={`w-7 h-7 ${colors.text}`} />
                </div>
                <h3 className="headline-medium text-white mb-3">{feature.title}</h3>
                <p className="body-medium">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}





