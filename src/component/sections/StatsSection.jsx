import { forwardRef } from "react";
import { STATS } from "../portfolioData";
import { StatCard } from "../portfolioComponents";

const StatsSection = forwardRef(function StatsSection({ run }, ref) {
  return (
    <div ref={ref} className="stats-band">
      <div className="stats-grid">
        {STATS.map((stat, index) => (
          <StatCard key={stat.label} {...stat} run={run} style={{ animationDelay: `${index * 0.12}s` }} />
        ))}
      </div>
    </div>
  );
});

export default StatsSection;
