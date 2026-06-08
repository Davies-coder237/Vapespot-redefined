import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#F0F0F0]">
      <div className="flex flex-col items-center gap-3 py-8">
        <Link to="/" aria-label="Vape Spot">
          <img src="/images/logo-vapespot.webp" alt="Vape Spot" className="h-8 w-auto opacity-80" />
        </Link>
        <p className="text-[11px] text-[#9E9E9E]">© 2026 Vape Spot. All rights reserved.</p>
      </div>
    </footer>
  );
}
