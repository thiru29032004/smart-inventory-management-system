import { PackageSearch } from "lucide-react";

/**
 * StockPilot wordmark: a single icon paired with set typography.
 * `compact` drops the text for the collapsed sidebar state.
 */
export default function Logo({ compact = false }) {
  return (
    <div className="logo" aria-label="StockPilot">
      <span className="logo-mark">
        <PackageSearch size={18} strokeWidth={2.25} />
      </span>
      {!compact && <span className="logo-text">StockPilot</span>}
    </div>
  );
}
