import SignInPrompt from "../../../Components/Modal/SignInPrompt.jsx";
import SearchBar from "./SearchBar.jsx";
import Filters from "./Filters/Filters.jsx";
import StadiumsGrid from "./StadiumsGrid.jsx";
import StadiumsLogic from "./StadiumsLogic.jsx";

export default function Stadiums() {
  const {
    search,
    filters,
    visible,
    loading,
    filteredStadiums,
    promptMessage,
    updateSearch,
    updateFilters,
    handleRemoveChip,
    handleSearch,
    handleReset,
    handleShowMore,
    isFavorite,
    handleToggleFavorite,
    handleViewDetails,
    closePrompt,
} = StadiumsLogic();

  return (
    <main className="w-full bg-[#F5F7FB]">
      <div className="mx-auto max-w-[1440px] px-[16px] sm:px-[24px] lg:px-[36px] pt-[40px] sm:pt-[56px] lg:pt-[64px] pb-[56px] lg:pb-[72px]">

        <SearchBar
          search={search}
          onChange={updateSearch}
          onSubmit={handleSearch}
        />

        <div className="mt-[20px] grid grid-cols-1 gap-[24px] lg:grid-cols-[300px_1fr] lg:items-start">

          <Filters
            filters={filters}
            onChange={updateFilters}
            onReset={handleReset}
            onRemoveChip={handleRemoveChip}
          />

          <StadiumsGrid
            stadiums={filteredStadiums}
            loading={loading}
            visible={visible}
            onShowMore={handleShowMore}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
            onViewDetails={handleViewDetails}
          />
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