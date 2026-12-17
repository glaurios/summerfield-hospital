/** Visible only in development: flags content awaiting confirmation from the hospital. */
export function PlaceholderNotice({ show, children }: { show: boolean; children: React.ReactNode }) {
  if (!show || process.env.NODE_ENV === "production") return null;
  return (
    <p role="note" className="mb-6 rounded-xl border-2 border-dashed border-sun bg-amber-50 p-4 text-sm font-semibold text-amber-900">
      DEV NOTE: {children}
    </p>
  );
}
