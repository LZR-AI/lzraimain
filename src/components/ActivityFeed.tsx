import { useEffect, useRef, useState } from 'react';
import type { ActivityItem, VisibleActivity } from '../types';

interface ActivityFeedProps {
  items: ActivityItem[];
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  const [visibleActivities, setVisibleActivities] = useState<VisibleActivity[]>(() => [
    { id: 0, index: 0, isLeaving: false },
    { id: 1, index: 1, isLeaving: false },
    { id: 2, index: 2, isLeaving: false },
    { id: 3, index: 3, isLeaving: false },
  ]);
  const nextIdRef = useRef(4);
  const nextIndexRef = useRef(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleActivities((prev) => {
        const firstItem = prev[0];
        const updatedFirst = { ...firstItem, isLeaving: true };
        return [updatedFirst, ...prev.slice(1)];
      });

      setTimeout(() => {
        setVisibleActivities((prev) => {
          const remaining = prev.slice(1);
          const nextIndex = nextIndexRef.current % items.length;
          nextIndexRef.current++;

          return [
            ...remaining,
            { id: nextIdRef.current++, index: nextIndex, isLeaving: false },
          ];
        });
      }, 750);
    }, 3000);

    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <div className="glass-card rounded-2xl p-10 flex flex-col min-h-[500px] premium-shadow-lg animate-fade-in-up animate-delay-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#C62828]/3 to-transparent pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="w-2.5 h-2.5 bg-[#22c55e] rounded-full pulse-dot"></div>
        <span className="text-sm font-medium text-[#B0B0B0] tracking-wide">Live System Activity</span>
      </div>

      <div className="flex-1 flex flex-col gap-4 relative z-10">
        {visibleActivities.map((activity) => {
          const item = items[activity.index];
          return (
            <div
              key={activity.id}
              className={`activity-item flex items-start gap-4 p-4 rounded-lg bg-[#0B0B0B]/40 border border-white/5 backdrop-blur-sm ${
                activity.isLeaving ? 'activity-item-leaving' : 'activity-item-entering'
              }`}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">
                {item.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[#E0E0E0] text-sm leading-relaxed">{item.text}</p>
                <p className="text-[#606060] text-xs mt-1">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
