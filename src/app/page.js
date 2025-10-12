import NewsTicker from "@/components/NewsTicker";
import LeftAdPanel from "@/components/LeftAdPanel";
import TabbedMarkets from "@/components/TabbedMarkets";
import MarketMoversTable from "@/components/MarketMoversTable";
import FooterBar from "@/components/FooterBar";

export default function Home() {
  return (
    <>
      <NewsTicker />
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-6 mt-6">
          {/* Left side ad only (sticky) */}
          <LeftAdPanel />

          {/* Main content */}
          <div className="flex-1 space-y-6">
            {/* Optional hero/summary */}
            <section className="rounded-xl border border-white/10 p-4">
              <h2 className="text-lg font-semibold mb-2">Market Summary</h2>
              <p className="text-sm text-zinc-300">
                Quick snapshot of major markets. (Replace with live widgets later.)
              </p>
            </section>

            {/* Advancers / Decliners */}
            <MarketMoversTable title="Advancers / Decliners" />

            {/* Tabbed tables including Forex */}
            <TabbedMarkets />

            {/* News & Analysis placeholder */}
            <section className="rounded-xl border border-white/10 p-4">
              <h2 className="text-lg font-semibold mb-2">Latest News & Analysis</h2>
              <p className="text-sm text-zinc-300">Coming next: RSS/feeds cards.</p>
            </section>

            {/* Courses / Education CTA */}
            <section className="rounded-xl border border-white/10 p-4">
              <h2 className="text-lg font-semibold mb-2">Courses</h2>
              <p className="text-sm text-zinc-300">Short modules on risk, entries/exits, and discipline.</p>
            </section>
          </div>
        </div>
      </div>
      <FooterBar />
    </>
  );
}
