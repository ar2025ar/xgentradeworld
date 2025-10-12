export default function FooterBar() {
  return (
    <footer className="mt-8 border-t border-white/10 text-sm text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <p className="mb-2">Disclaimer: Educational content. Not financial advice.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
