export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Minimal header */}
      <div className="px-6 md:px-12 py-6">
        <a
          href="/"
          className="text-2xl font-serif font-bold text-primary italic tracking-tight"
        >
          Root Yoga
        </a>
      </div>
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        {children}
      </main>
    </div>
  );
}
