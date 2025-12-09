import { Users, Zap, Globe, Shield } from 'lucide-react';

const stats = [
  {
    icon: Zap,
    value: '4',
    label: 'Copilot Modes',
    description: 'Agent, Ask, Edit, Plan',
  },
  {
    icon: Shield,
    value: 'E2E',
    label: 'Encrypted',
    description: 'AES-256 + Token Auth',
  },
  {
    icon: Globe,
    value: '3',
    label: 'Platforms',
    description: 'Windows, macOS, Linux',
  },
  {
    icon: Users,
    value: 'MIT',
    label: 'Open Source',
    description: 'Free forever',
  },
];

export function Stats() {
  return (
    <section className="py-12 px-4 bg-black border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center group">
                <Icon className="w-5 h-5 mx-auto mb-3 text-violet-500" />
                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1 tracking-tight">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-violet-400 font-semibold mb-1">{stat.label}</div>
                <div className="text-xs text-gray-600">{stat.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
