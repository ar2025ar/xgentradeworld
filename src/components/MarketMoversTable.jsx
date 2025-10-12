export default function MarketMoversTable({ title, rows }) {
  const data = rows && rows.length ? rows : [
    { symbol: "AAPL", name: "Apple Inc.", price: "215.40", change: "+1.35", pct: "+0.63%" },
    { symbol: "NIO",  name: "NIO Inc.",   price: "4.95",  change: "+0.09", pct: "+1.85%" },
    { symbol: "BTC",  name: "Bitcoin",    price: "64,850",change: "-420",  pct: "-0.64%" },
  ];

  return (
    <div className="rounded-xl border border-white/10 overflow-hidden">
      <div className="px-4 py-2 bg-zinc-900 text-sm font-medium">{title}</div>
      <table className="w-full text-sm">
        <thead className="text-zinc-400 bg-zinc-950">
          <tr>
            <th className="text-left px-4 py-2">Symbol</th>
            <th className="text-left px-4 py-2">Name</th>
            <th className="text-right px-4 py-2">Price</th>
            <th className="text-right px-4 py-2">Change</th>
            <th className="text-right px-4 py-2">% </th>
          </tr>
        </thead>
        <tbody>
          {data.map((r)=>(
            <tr key={r.symbol} className="border-t border-white/5">
              <td className="px-4 py-2 font-semibold">{r.symbol}</td>
              <td className="px-4 py-2 text-zinc-300">{r.name}</td>
              <td className="px-4 py-2 text-right">{r.price}</td>
              <td className={`px-4 py-2 text-right ${r.change.startsWith("+")?"text-green-500":"text-red-500"}`}>{r.change}</td>
              <td className={`px-4 py-2 text-right ${r.pct.startsWith("+")?"text-green-500":"text-red-500"}`}>{r.pct}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
