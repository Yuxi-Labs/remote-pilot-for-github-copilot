import { Coffee, Plane, Moon, Sofa } from 'lucide-react';

const useCases = [
  {
    icon: Coffee,
    title: 'Coffee Shop Coding',
    description: 'Grab your laptop, find a good spot, and pick up right where you left off. Full Copilot, full workspace.',
    gradient: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/30',
    iconColor: 'text-amber-400',
  },
  {
    icon: Sofa,
    title: 'Couch Mode',
    description: 'Debug from the sofa. Ask Copilot questions, run tests, check logs—all from your tablet.',
    gradient: 'from-violet-500/20 to-purple-500/20',
    border: 'border-violet-500/30',
    iconColor: 'text-violet-400',
  },
  {
    icon: Plane,
    title: 'On The Go',
    description: 'Airport, train, hotel—your VS Code session travels with you. No VPN, no hassle.',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Moon,
    title: 'Late Night Ideas',
    description: '2am breakthrough? Open your phone, chat with Copilot, ship it before you forget.',
    gradient: 'from-indigo-500/20 to-violet-500/20',
    border: 'border-indigo-500/30',
    iconColor: 'text-indigo-400',
  },
];

export function UseCases() {
  return (
    <section className="py-16 md:py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 tracking-tighter">
            Anywhere.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-md mx-auto">
            Your VS Code session is always just a tap away—no matter where life takes you.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl bg-gradient-to-br ${useCase.gradient} border ${useCase.border} overflow-hidden hover:scale-[1.02] transition-all duration-300`}
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <Icon className={`w-10 h-10 ${useCase.iconColor} mb-6`} />
                  <h3 className="headline-large text-white mb-3">{useCase.title}</h3>
                  <p className="body-medium text-gray-300">{useCase.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
