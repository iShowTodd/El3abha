export default function PaymentMethod({ children }) {
  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">Payment method</h2>
      <div className="mt-[16px] flex flex-col gap-[16px]">{children}</div>
    </section>
  );
}
