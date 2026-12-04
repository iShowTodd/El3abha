import { FormField } from "../../../Components/Fields/FormField.jsx";
import DateField from "../../../Components/Fields/DateField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import Header from "../../../Components/Header.jsx"
import { todayISO } from "../../../utils/bookingUtils.js";

export default function SearchBar({ search, onChange, onSubmit }) {
  return (
    <>
      <Header
      title={"Explore Stadiums"}
      subtitle={"A great game is closer than you think. Find your perfect space."}
      />

      <form
        onSubmit={onSubmit}
        className="mt-[24px] grid grid-cols-1 gap-[12px] md:grid-cols-[1fr_1fr_auto] md:gap-[20px] md:items-stretch"
      >
        <FormField label="Search stadiums" variant="compact" as="label">
          <InputField
            type="text"
            value={search.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Stadium name"
          />
        </FormField>

        <DateField
          label="Date"
          value={search.date}
          min={todayISO()}
          onChange={(e) => onChange({ date: e.target.value })}
        />

      </form>
    </>
  );
}
