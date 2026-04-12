"use client";

export default function MedsPage() {
  return (
    <div className="h-full w-full" style={{ height: "calc(100vh - 120px)" }}>
      <iframe
        src="/med-report.html"
        className="w-full h-full border-0"
        title="Medication Safety Report for Frank J. Busacca"
      />
    </div>
  );
}
