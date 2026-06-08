export function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid #E5E7EB" }}
      className="w-full bg-white py-8"
    >
      <div className="flex flex-col items-center gap-2">
        <p className="text-[13px] font-semibold tracking-wide text-[#1F1F1F]">
          © 2026 Vape Spot. All rights reserved.
        </p>
        <p className="text-[11px] font-normal text-[#6B7280] mt-1">
          For adult consumers only. Age restrictions apply.
        </p>
      </div>
    </footer>
  );
}
