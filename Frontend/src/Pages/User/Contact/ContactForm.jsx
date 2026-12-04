import { useState } from "react";
import Button from "../../../Components/Button.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";

const fieldBorder =
  "px-[16px] rounded-[12px] border border-[#CBD5E1] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors";

function Field({ id, label, children }) {
  return (
    <div className="flex flex-col gap-[8px]">
      <label htmlFor={id} className="text-[15px] sm:text-[16px] font-medium text-[#17243B]">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.id]: e.target.value }));
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="w-full p-[20px] sm:p-[28px] lg:p-[36px] rounded-[20px] lg:rounded-[24px] bg-white border border-[#E2E8F0] shadow-[0_8px_28px_rgba(23,36,59,0.07)] flex flex-col gap-[18px] lg:gap-[22px]"
    >
      <h2 className="text-[22px] sm:text-[26px] lg:text-[28px] font-bold tracking-[-0.01em] text-[#17243B]">
        Send us a message
      </h2>

      <Field id="name" label="Name">
        <InputField
          id="name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          className={`${fieldBorder} h-[52px]`}
        />
      </Field>

      <Field id="phone" label="Phone">
        <InputField
          id="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
          className={`${fieldBorder} h-[52px]`}
        />
      </Field>

      <Field id="message" label="Message">
        <InputField
          id="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={`${fieldBorder} py-[14px]`}
        />
      </Field>

      <Button
        title="Send message"
        type="submit"
        others="w-full h-[46px] justify-center rounded-[12px] bg-[#2563EB] text-white text-[15px] sm:text-[16px] font-bold hover:bg-[#1D4ED8] transition-colors"
      />
    </form>
  );
}
