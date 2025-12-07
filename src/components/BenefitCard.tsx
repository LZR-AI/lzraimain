interface BenefitCardProps {
  benefit: string;
  index: number;
  isFullWidth?: boolean;
}

const DELAY_CLASSES = [
  'animate-delay-100',
  'animate-delay-200',
  'animate-delay-300',
  'animate-delay-400',
  'animate-delay-500',
];

export function BenefitCard({ benefit, index, isFullWidth = false }: BenefitCardProps) {
  const delayClass = DELAY_CLASSES[index % DELAY_CLASSES.length];

  return (
    <article
      className={`scroll-animate glass-card rounded-2xl p-8 premium-shadow hover:scale-105 transition-all duration-500 group ${
        isFullWidth ? 'md:col-span-2' : ''
      } ${delayClass}`}
    >
      <div className="flex items-start gap-4">
        <div className="w-2 h-2 rounded-full bg-[#C62828] mt-3 group-hover:glow-red transition-all" aria-hidden="true"></div>
        <p className="text-[#E0E0E0] text-xl leading-relaxed">{benefit}</p>
      </div>
    </article>
  );
}
