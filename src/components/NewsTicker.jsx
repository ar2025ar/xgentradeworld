"use client";
const headlines = [
  "CPI beats expectations; bond yields jump",
  "USD dips as DXY cools off",
  "Crude holds gains on supply concerns",
  "Gold steady near highs",
  "BTC consolidates after breakout",
];

export default function NewsTicker() {
  return (
    <div className="w-full border-b border-white/10 bg-zinc-900">
      <div className="max-w-6xl mx-auto px-0 overflow-hidden">
        <div className="ticker whitespace-nowrap">
          {headlines.concat(headlines).map((h,i)=>(
            <span key={i} className="inline-block px-6 py-2 text-sm text-zinc-200">{h}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
