import { Button } from "@/common/ui/actions/button";
import { ButtonGroup } from "@/common/ui/actions/button-group";
import { LEDGER_RANGES, LedgerRange } from "@/features/ledger/dateRange";
import { Link } from "@tanstack/react-router";

export const DateRangeButtons = ({
  activeRange,
}: {
  activeRange: LedgerRange;
}) => (
  <ButtonGroup aria-label="Date range">
    {LEDGER_RANGES.map(({ value, label }) => {
      const isActive = activeRange === value;
      return (
        <Button
          key={value}
          variant={isActive ? "primary" : "outline"}
          size="sm"
          aria-pressed={isActive}
          asChild
        >
          <Link
            to="/parents/ledger"
            search={(prev) => ({
              ...prev,
              range: value === "all" ? undefined : value,
            })}
          >
            {label}
          </Link>
        </Button>
      );
    })}
  </ButtonGroup>
);
