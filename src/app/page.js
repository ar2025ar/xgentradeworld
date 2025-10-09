export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="py-6 border-b mb-6">
        <h1 className="text-3xl font-bold">XGenTradeWorld</h1>
        <p className="text-sm">Signals, news, and market insights.</p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 p-4 border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Today's Signals</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>BTC/USD — Buy above 63,200</li>
            <li>ETH/USD — Watch 3,100 support</li>
            <li>NIO — Momentum turning up</li>
          </ul>
        </div>

        <aside className="p-4 border rounded-lg">
          <h3 className="font-semibold mb-2">Subscribe</h3>
          <form className="flex gap-2">
            <input className="border p-2 rounded flex-1" placeholder="Email" />
            <button className="px-4 py-2 rounded bg-black text-white">Join</button>
          </form>
          <p className="text-xs mt-2">Get daily buy/sell alerts in your inbox.</p>
        </aside>
      </section>
    </main>
  );
}
