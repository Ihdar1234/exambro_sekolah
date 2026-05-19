export default function CBTLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col font-sans select-none">
      {children}
    </div>
  );
}
