"use client";
import MarketMoversTable from "./MarketMoversTable";

const tabs = ["Stocks","Crypto","Futures","Indices","Forex"];

const dataByTab = {
  Stocks: [
    { symbol: "AAPL", name: "Apple Inc.",  price: "215.40", change: "+1.35", pct: "+0.63%" },
    { symbol: "TSLA", name: "Tesla Inc.",  price: "242.10", change: "-2.80", pct: "-1.14%" },
    { symbol: "NVDA", name: "NVIDIA",      price: "109.30", change: "+0.95", pct: "+0.88%" },
  ],
  Crypto: [
    { symbol: "BTCUSD", name: "Bitcoin",     price: "64,850", change: "-420",  pct: "-0.64%" },
    { symbol: "ETHUSD", name: "Ethereum",    price: "3,040",  change: "+18",   pct: "+0.60%" },
    { symbol: "SOLUSD", name: "Solana",      price: "175.20", change: "+4.20", pct: "+2.46%" },
  ],
  Futures: [
    { symbol: "ES",   name: "S&P 500 Futures", price: "5210.50", change: "+8.50",  pct: "+0.16%" },
    { symbol: "NQ",   name: "NASDAQ Futures",  price: "16780.0", change: "-40.75", pct: "-0.24%" },
    { symbol: "GC",   name: "Gold Futures",    price: "2415.3",  change: "+2.4",   pct: "+0.10%" },
  ],
  Indices: [
    { symbol: "SPX",  name: "S&P 500",   price: "5210.02", change: "+22.31", pct: "+0.43%" },
    { symbol: "NDX",  name: "NASDAQ 100",price: "16220.5", change: "-35.1",  pct: "-0.22%" },
    { symbol: "DJI",  name: "Dow Jones", price: "40320.1", change: "+85.6",  pct: "+0.21%" },
  ],
  Forex: [
    { symbol: "EURUSD", name: "Euro / US Dollar",   price: "1.0875", change: "+0.0021", pct: "+0.19%" },
    { symbol: "USDJPY", name: "US Dollar / Yen",    price: "149.20", change: "-0.35",   pct: "-0.23%" },
    { symbol: "GBPUSD", name: "British Pound / USD",price: "1.2760", change: "+0.0010", pct: "+0.08%" },
  ],
};

export default function TabbedMarkets() {
  const [tab, setTab] = React.useState("Stocks");
  return (
    <div className="rounded-xl border border-white/10">
      <div className="flex flex-wrap gap-2 px-2 py-2 bg-zinc-900">
        {tabs.map((t)=>(
          <button
            key={t}
            onClick={()=>setTab(t)}
            className={`px-3 py-1.5 rounded-md text-sm ${tab===t?"bg-blue-600":"bg-zinc-800 hover:bg-zinc-700"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="p-4">
        <MarketMoversTable title={`${tab} — Advancers / Decliners`} rows={dataByTab[tab]} />
      </div>
    </div>
  );
}
