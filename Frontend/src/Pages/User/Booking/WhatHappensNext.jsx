import { Link } from "react-router-dom";


export default function WhatHappensNext() {
  return (
    <section className="rounded-[16px] bg-[#EFF6FF] p-[20px]">
      <h2 className="text-[16px] font-bold text-[#17243B]">What happens next?</h2>
      <ol className="mt-[12px] flex flex-col gap-[4px] text-[14px] leading-[1.5] text-[#64748B]">
        <li>1. Transfer the deposit using InstaPay.</li>
        <li>2. Upload the successful transfer receipt.</li>
        <li>3. We'll review your payment and update your booking status.</li>
      </ol>
      <p className="mt-[16px] text-[14px] font-bold text-[#17243B]">
        Need help with your payment?{" "}
        <Link to={"/contact_us"} className="text-[#2563EB] hover:underline">
          Contact support
        </Link>
      </p>
    </section>
  );
}
