import SignInPrompt from "../../../Components/Modal/SignInPrompt.jsx";
import Button from "../../../Components/Button.jsx";
import StadiumDetailsLogic from "./StadiumDetailsLogic.jsx";

import StadiumHeader from "./Section1/StadiumHeader.jsx";
import StadiumPhotos from "./Section1/StadiumPhotos.jsx";
import BookingSection from "./BookingSection.jsx";
import HomeGroundCard from "./Section2/HomeGroundCard.jsx";
import LocationCard from "./Section2/LocationCard.jsx";
import ReviewsCard from "./Section2/ReviewsCard.jsx";

export default function StadiumDetails() {
  const {
    loading,
    stadium,
    isFavorite,
    links,
    payment,
    handleToggleFavorite,
    date,
    setDate,
    slots,
    slotsLoading,
    hour,
    setPickedHour,
    handleContinue,
    reviews,
    reviewsTotal,
    loadingMore,
    loadMoreReviews,
    canWriteReview,
    hasPlayedHere,
    myReview,
    handleSubmitReview,
    promptMessage,
    closePrompt,
    goToStadiums,
  } = StadiumDetailsLogic();

  if (loading) {
    return (
      <main className="w-full bg-[#F5F7FB] px-[16px] py-[80px] text-center text-[15px] text-[#64748B]">
        Loading stadium...
      </main>
    );
  }

  if (!stadium) {
    return (
      <main className="w-full bg-[#F5F7FB] px-[16px] py-[80px] text-center text-[15px] text-[#64748B]">
        <p>Stadium not found.</p>
        <Button
          type="button"
          title="Explore stadiums"
          onClick={goToStadiums}
          others="mx-auto mt-[16px] h-[44px] justify-center rounded-[10px] bg-[#2563EB] px-[20px] font-bold text-white hover:bg-[#1D4ED8] transition-colors"
        />
      </main>
    );
  }

  return (
    <main className="w-full bg-[#F5F7FB]">
      <div className="mx-auto max-w-[1440px] px-[16px] sm:px-[24px] lg:px-[36px] pt-[32px] sm:pt-[48px] lg:pt-[56px] pb-[56px] lg:pb-[72px]">
        <div className="flex flex-col gap-[16px]">
          <StadiumHeader
            stadium={stadium}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
          <StadiumPhotos
            name={stadium.name}
            images={stadium.images}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>

        <div className="mt-[24px] grid grid-cols-1 gap-[20px] lg:grid-cols-[1fr_380px] lg:items-start lg:gap-[24px]">
          <aside className="flex flex-col gap-[16px] lg:col-start-2 lg:row-start-1">
            <BookingSection
              price={stadium.price}
              duration={stadium.durationHours}
              date={date}
              onDateChange={setDate}
              slots={slots}
              hour={hour}
              onPickHour={setPickedHour}
              slotsLoading={slotsLoading}
              payment={payment}
              onContinue={handleContinue}
            />
          </aside>

          <div className="flex flex-col gap-[20px] lg:col-start-1 lg:row-start-1">
            <HomeGroundCard
              description={stadium.description}
              facilities={stadium.facilities}
              openFrom={stadium.openFrom}
              openTo={stadium.openTo}
            />
            <LocationCard
              name={stadium.name}
              address={[stadium.address, stadium.area, stadium.city].filter(Boolean).join(", ")}
              links={links}
            />
            <ReviewsCard
              reviews={reviews}
              reviewsTotal={reviewsTotal}
              loadingMore={loadingMore}
              onLoadMore={loadMoreReviews}
              canWriteReview={canWriteReview}
              hasPlayedHere={hasPlayedHere}
              myReview={myReview}
              onSubmitReview={handleSubmitReview}
            />
          </div>
        </div>
      </div>

      <SignInPrompt
        open={promptMessage !== null}
        message={promptMessage}
        onClose={closePrompt}
      />
    </main>
  );
}