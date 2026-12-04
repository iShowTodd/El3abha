import { useState } from "react";
import StarRating from "../../../../Components/StarRating.jsx";
import UserAvatar from "../../../../Components/UserAvatar.jsx";
import Button from "../../../../Components/Button.jsx";
import InputField from "../../../../Components/Fields/InputFields.jsx";
import { formatLongDate } from "../../../../utils/bookingUtils.js";

export default function ReviewsCard({ reviews, reviewsTotal, loadingMore, onLoadMore }) {
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState("");

  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px] sm:p-[32px]">

      <h2 className="text-[18px] font-bold text-[#17243B]">Rate this stadium</h2>
      <div className="mt-[20px]">
        <StarRating
          value={myRating}
          onChange={setMyRating}
          sizeClass="size-[28px]"
          gapClass="gap-[18px]"
        />
      </div>

      <div className="mt-[20px] h-[114px] rounded-[12px] border border-[#94A3B8] bg-white p-[16px] focus-within:border-[#2563EB] [&_textarea]:h-full [&_textarea]:text-[14px]">
        <InputField
          rows={3}
          value={myComment}
          onChange={(e) => setMyComment(e.target.value)}
          placeholder="Do you want to share your experience ?"
        />
      </div>

      <div className="mt-[16px] flex sm:justify-end">
        <Button
          type="button"
          title="Submit review"
          others="h-[46px] w-full justify-center rounded-[12px] bg-[#2563EB] px-[20px] text-[14px] font-bold text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto"
        />
      </div>

      <h2 className="mt-[28px] text-[18px] font-bold text-[#17243B]">Players love this pitch</h2>

      <ul className="mt-[20px] flex flex-col gap-[24px]">
        {reviews.map((r) => (
          <li key={r.id} className="flex gap-[14px]">
            <UserAvatar
              name={r.userName}
              sizeClass="size-[44px] text-[14px]"
              bgClass="bg-[#EFF6FF]"
            />
            <div className="min-w-0">
              <p className="flex flex-wrap items-baseline gap-x-[10px]">
                <span className="text-[16px] font-medium text-[#17243B]">
                  {r.userName}
                </span>
                <span className="text-[14px] text-[#64748B]">
                  {formatLongDate(r.date)}
                </span>
              </p>
              <div className="mt-[4px]">
                <StarRating
                  value={r.rating}
                  readOnly
                  sizeClass="size-[12px]"
                  gapClass="gap-[2px]"
                />
              </div>
              <p className="mt-[4px] text-[16px] leading-[1.5] text-[#64748B]">
                {r.comment}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {reviews.length < reviewsTotal && (
        <div className="mt-[16px] flex justify-center">
          <Button
            type="button"
            title={loadingMore ? "Loading..." : "Show more"}
            onClick={onLoadMore}
            disabled={loadingMore}
            others="h-[46px] w-full justify-center rounded-[12px] border border-[#2563EB] bg-white px-[18px] text-[14px] font-bold text-[#2563EB] transition-colors hover:bg-[#EFF6FF] disabled:opacity-60 sm:w-auto"
          />
        </div>
      )}
    </section>
  );
}