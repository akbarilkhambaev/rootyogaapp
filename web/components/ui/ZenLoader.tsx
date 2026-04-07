"use client";

export default function ZenLoader() {
  return (
    <div className="flex items-center justify-center w-full py-24">
      <div
        className="zen-loader w-12 h-12 rounded-full"
        style={{ backgroundColor: "#526442" }}
        aria-label="Loading…"
        role="status"
      />
    </div>
  );
}
