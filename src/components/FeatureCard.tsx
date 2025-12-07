import type { Feature } from '../types';

interface FeatureCardProps extends Feature {
  index: number;
}

export function FeatureCard({ icon: Icon, title, description, delay }: FeatureCardProps) {
  return (
    <article
      className={`scroll-animate ${delay} glass-card rounded-2xl p-10 premium-shadow-lg hover:scale-105 transition-all duration-500 group cursor-pointer`}
    >
      <div className="w-16 h-16 bg-gradient-to-br from-[#C62828] to-[#B71C1C] rounded-xl flex items-center justify-center mb-8 group-hover:glow-red transition-all duration-300 group-hover:scale-110">
        <Icon className="w-8 h-8 text-white" aria-hidden="true" />
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-[#B0B0B0] leading-relaxed text-lg">{description}</p>
    </article>
  );
}
