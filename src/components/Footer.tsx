export function Footer() {
  return (
    <footer className="bg-[#FDFBF7] border-t border-[#E7E5E0]">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#111111]"
          >
            IndigoLens Ads
          </a>
          <p className="mt-1.5 text-sm text-[#5C5C60]">
            AI Commercials Studio · Part of the IndigoLens creative suite (indigolens.in)
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#5C5C60]">
          <a href="#work" className="hover:text-[#111111] transition-colors">
            Work
          </a>
          <a href="#packages" className="hover:text-[#111111] transition-colors">
            Packages
          </a>
          <a href="#clients" className="hover:text-[#111111] transition-colors">
            Clients
          </a>
          <a href="#process" className="hover:text-[#111111] transition-colors">
            Process
          </a>
          <a href="#book" className="text-[#8E3B53] font-semibold hover:text-[#702B3F] transition-colors">
            Start a Brief
          </a>
        </nav>
      </div>

      <div className="border-t border-[#EEEAE4]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C5C60]">
          <p>© {new Date().getFullYear()} IndigoLens Ads. All commercial rights delivered cleanly to clients.</p>
          <p>
            Official Domain: <span className="font-semibold text-[#111111]">indigolens.in</span> · Inquiries:{' '}
            <a
              href="mailto:hello@indigolens.in"
              className="font-medium text-[#8E3B53] hover:underline"
            >
              hello@indigolens.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
