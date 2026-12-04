import FiltersSidebar from "./FiltersSidebar.jsx";
import FiltersSheet from "./FiltersSheet.jsx";
import { buildChips } from "./filterData.jsx";

export default function Filters({ filters, onChange, onReset, onRemoveChip }) {
  const chips = buildChips(filters);

  return (
    <div>
      <FiltersSheet
        filters={filters}
        chips={chips}
        onChange={onChange}
        onReset={onReset}
        onRemoveChip={onRemoveChip}
      />
      <FiltersSidebar
        filters={filters}
        onChange={onChange}
        onReset={onReset}
      />
    </div>
  );
}
