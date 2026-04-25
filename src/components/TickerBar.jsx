const tickerItems = [
  { label: "SYSTEM STATUS", value: "ONLINE" },
  { label: "PLAYERS", value: "12,847" },
  { label: "UPTIME", value: "99.9%" },
  { label: "QUESTS DEPLOYED TODAY", value: "47,291" },
  { label: "MANIFESTATIONS", value: "847K+" },
  { label: "ACTIVE STREAKS", value: "3.2M" },
  { label: "GRAND MANIFESTORS", value: "142" },
  { label: "LATENCY", value: "12ms" },
];

export const TickerBar = () => {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-cyber-bg/80 backdrop-blur-xl border-b border-cyber-primary/20 overflow-hidden">
      <div className="flex gap-12 py-2 whitespace-nowrap animate-[ticker-scroll_40s_linear_infinite]">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 font-orbitron text-[10px] tracking-[0.25em] text-cyber-text-muted uppercase shrink-0"
          >
            <span className="w-1.5 h-1.5 bg-cyber-primary rotate-45" />
            <span>
              {item.label}:{" "}
              <span className="text-cyber-primary">{item.value}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
