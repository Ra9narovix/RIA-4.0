export function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface rounded-2xl shadow-md p-6">
      {children}
    </div>
  );
}
