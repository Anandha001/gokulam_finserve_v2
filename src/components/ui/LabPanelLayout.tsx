import type { ReactNode } from "react";

/** Shared 12-column responsive layout used by every Wealth Lab calculator panel. */
export function LabPanelLayout({
  controls,
  results,
  disclaimer,
  action,
}: {
  controls: ReactNode;
  results: ReactNode;
  disclaimer: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 rounded-3xl border border-hairline bg-white p-5 shadow-[0_4px_20px_-10px_rgba(11,31,58,0.08)] sm:p-6 lg:col-span-5">
        {controls}
      </div>
      <div className="flex flex-col gap-5 lg:col-span-7">
        {results}
        <div className="mt-auto flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-ink-muted">{disclaimer}</p>
          {action}
        </div>
      </div>
    </div>
  );
}
