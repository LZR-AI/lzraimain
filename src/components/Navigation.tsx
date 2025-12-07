interface NavigationProps {
  isScrolled: boolean;
}

export function Navigation({ isScrolled }: NavigationProps) {
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#1a1a1a] premium-shadow'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold text-white tracking-tight">
            LZR.AI Systems
          </div>
          <div className="flex gap-8 items-center">
            <a
              href="#demos"
              className="text-sm text-[#E0E0E0] hover:text-white transition-colors duration-300"
            >
              Demos
            </a>
            <a
              href="#pricing"
              className="text-sm text-[#E0E0E0] hover:text-white transition-colors duration-300"
            >
              Pricing
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#C62828] text-white text-sm font-medium rounded-lg hover:bg-[#B71C1C] transition-all duration-300 hover:glow-red hover:scale-105"
            >
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
