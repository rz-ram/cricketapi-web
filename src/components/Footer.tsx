export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
                <span className="text-white font-bold text-[10px]">C</span>
              </div>
              <span className="text-white font-medium text-sm">
                CricketAPI
              </span>
            </div>
            <p className="text-[#555] text-sm leading-relaxed">
              The complete cricket data API for developers.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-[#888] text-sm mb-4">product</h4>
            <ul className="space-y-2.5">
              {["features", "pricing", "changelog", "status"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#555] hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers */}
          <div>
            <h4 className="text-[#888] text-sm mb-4">developers</h4>
            <ul className="space-y-2.5">
              {["documentation", "API reference", "SDKs", "postman collection"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#555] hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#888] text-sm mb-4">company</h4>
            <ul className="space-y-2.5">
              {["about", "blog", "privacy", "terms"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#555] hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#444] text-sm">
            © 2026 CricketAPI
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#444] hover:text-white transition-colors text-sm">
              twitter
            </a>
            <a href="#" className="text-[#444] hover:text-white transition-colors text-sm">
              github
            </a>
            <a href="#" className="text-[#444] hover:text-white transition-colors text-sm">
              discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
