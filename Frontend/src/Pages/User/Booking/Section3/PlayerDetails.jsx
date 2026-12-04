import { FormField, FieldError } from "../../../../Components/Fields/FormField.jsx";
import InputField from "../../../../Components/Fields/InputFields.jsx";

const playerFields = [
  { key: "name", label: "Full name", type: "text", full: false },
  { key: "phone", label: "Phone number", type: "tel", full: false },
  { key: "email", label: "Email address", type: "email", full: true },
  {
    key: "note",
    label: "Note for the stadium (optional)",
    type: "text",
    full: true,
    placeholder: "Anything the stadium should know?",
  },
];

export default function PlayerDetails({ form, errors, onFieldChange }) {
  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">Player details</h2>
      <p className="mt-[8px] text-[14px] text-[#64748B]">
        We’ll send your booking confirmation here.
      </p>

      <div className="mt-[16px] grid grid-cols-1 gap-[12px] md:grid-cols-2">
        {playerFields.map((f) => (
          <div key={f.key} className={f.full ? "md:col-span-2" : ""}>
            <FormField
              label={f.label}
              htmlFor={`player-${f.key}`}
              variant="compact"
              error={Boolean(errors[f.key])}
            >
              <InputField
                id={`player-${f.key}`}
                type={f.type}
                value={form[f.key]}
                placeholder={f.placeholder}
                onChange={(e) => onFieldChange(f.key, e.target.value)}
              />
            </FormField>
            {errors[f.key] && <FieldError>{errors[f.key]}</FieldError>}
          </div>
        ))}
      </div>
    </section>
  );
}
