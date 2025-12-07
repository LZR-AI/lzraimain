import type { ProcessStep } from '../types';

interface ProcessStepCardProps extends ProcessStep {
  index: number;
}

const DELAY_CLASSES = [
  'animate-delay-100',
  'animate-delay-200',
  'animate-delay-300',
];

export function ProcessStepCard({ number, title, description, index }: ProcessStepCardProps) {
  const delayClass = DELAY_CLASSES[index % DELAY_CLASSES.length];

  return (
    <article className={`scroll-animate text-center ${delayClass}`}>
      <div className="w-20 h-20 bg-gradient-to-br from-[#C62828] to-[#B71C1C] rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-8 glow-red premium-shadow-lg">
        {number}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-[#B0B0B0] text-lg leading-relaxed">{description}</p>
    </article>
  );
}
