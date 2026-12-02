import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, ShieldCheck, ArrowRight } from "lucide-react";
import { NourishNetLogo } from "../components/shared/NourishNetLogo";

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      location.pathname === path ? "text-[#245B45] font-semibold" : "text-[#4D5D54] hover:text-[#245B45]"
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#26352D]">
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "border-b border-[#E2EAE3] bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(23,61,48,0.06)]"
            : "border-b border-[#E2EAE3]/70 bg-[#FAF9F5]/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link to="/">
            <NourishNetLogo variant="horizontal" theme="light" />
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link to="/about" className={navLinkClass("/about")}>
              About
            </Link>
            <a href="/#features" className="text-sm font-medium text-[#4D5D54] hover:text-[#245B45] transition-colors">
              Features
            </a>
            <a href="/#how-it-works" className="text-sm font-medium text-[#4D5D54] hover:text-[#245B45] transition-colors">
              How It Works
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4D5D54] hover:text-[#173D30] px-3.5 py-2 rounded-xl border border-[#DCE6DE] bg-white hover:bg-[#EAF2E9] transition-all"
            >
              <ShieldCheck size={14} /> Mess Admin Login
            </Link>
            <Link
              to="/student"
              className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#245B45] hover:bg-[#173D30] text-white px-4 py-2 rounded-xl shadow-sm transition-all"
            >
              Get Started <ArrowRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg border border-[#E2EAE3] bg-white text-[#26352D]"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#E2EAE3] bg-white px-4 py-4 flex flex-col gap-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1.5">
              Home
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1.5">
              About
            </Link>
            <a href="/#features" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1.5">
              Features
            </a>
            <a href="/#how-it-works" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1.5">
              How It Works
            </a>
            <div className="pt-2 border-t border-[#E2EAE3] flex flex-col gap-2">
              <Link
                to="/student"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold bg-[#245B45] text-white px-4 py-2.5 rounded-xl"
              >
                Get Started <ArrowRight size={15} />
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold bg-[#EAF2E9] text-[#173D30] px-4 py-2.5 rounded-xl"
              >
                <ShieldCheck size={15} /> Mess Admin Login
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className="flex-1">
        <Outlet />
      </div>

      <footer className="bg-[#173D30] text-[#E3EFE6] border-t border-[#245B45]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="mb-3">
              <NourishNetLogo variant="horizontal" theme="dark" />
            </div>
            <p className="text-sm text-[#BFD5C6] max-w-md leading-relaxed">
              Better Food. Smarter Decisions. Less Waste. An AI-powered college mess management and menu recommendation
              ecosystem connecting anonymous student feedback with data-driven dining operations.
            </p>
            <p className="text-xs text-[#95B5A0] mt-4">
              Institutional Context: JK Lakshmipat University (JKLU), Jaipur, Rajasthan, India
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#BFD5C6]">
              <li><Link to="/student" className="hover:text-white transition">Student Portal</Link></li>
              <li><Link to="/student/menu" className="hover:text-white transition">Today’s Menu</Link></li>
              <li><Link to="/student/weekly-menu" className="hover:text-white transition">Weekly Menu</Link></li>
              <li><Link to="/student/feedback" className="hover:text-white transition">Anonymous Feedback</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Ecosystem</h4>
            <ul className="space-y-2 text-sm text-[#BFD5C6]">
              <li><Link to="/about" className="hover:text-white transition">About NourishNet</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition">How It Works</Link></li>
              <li><Link to="/login" className="hover:text-white transition">Mess Admin Login</Link></li>
              <li>JKLU Central Dining Hall, Jaipur</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#95B5A0]">
          © {new Date().getFullYear()} NourishNet · JK Lakshmipat University, Jaipur · Better Food. Smarter Decisions. Less Waste.
        </div>
      </footer>
    </div>
  );
}
