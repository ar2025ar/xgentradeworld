import Link from "next/link";

const items = [
  ["MARKETS","/markets"],
  ["NEWS","/news"],
  ["ANALYSIS","/analysis"],
  ["TECH","/tech"],
  ["CHARTS","/charts"],
  ["COURSE","/course"],
  ["MARKET MOVES","/moves"],
  ["EDITION","/edition"],
];

export default function MainMenu() {
  return (
    <nav className="w-full bg-zinc-950 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center gap-4">
        {items.map(([label,href])=>(
          <Link key={label} href={href} className="text-xs sm:text-sm text-zinc-300 hover:text-white">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
