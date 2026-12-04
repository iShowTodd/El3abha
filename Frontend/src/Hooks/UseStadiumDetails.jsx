import { useState, useEffect } from "react";

//API
import { mockStadiumDetails, mockReviews, getMockBookedHours } from "../Data/MockStadiumDetails.js";

const REVIEWS_PAGE_SIZE = 3;

export default function useStadiumDetails(id, date) {
  const [stadium, setStadium] = useState(null);
  const [loading, setLoading] = useState(true);

  const [bookedHours, setBookedHours] = useState(null);
  const [hoursLoading, setHoursLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [reviewsTotal, setReviewsTotal] = useState(0);
  const [reviewsPage, setReviewsPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    let active = true;

    async function getStadium() {
      await Promise.resolve();
      if (!active) return;

      setLoading(true);

      try {
        await new Promise((resolve) => setTimeout(resolve, 200));
        if (active) {
          setStadium(mockStadiumDetails[id] ?? null);
          setReviews(mockReviews.slice(0, REVIEWS_PAGE_SIZE));
          setReviewsTotal(mockReviews.length);
          setReviewsPage(1);
          setLoading(false);
        }
      } catch {
        if (active) setLoading(false);
      }
    }

    getStadium();

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!stadium) return;
    let active = true;

    async function getBooked() {
      await Promise.resolve();
      if (!active) return;

      setHoursLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 150));
        if (active) {
          setBookedHours(getMockBookedHours(stadium.id, date));
          setHoursLoading(false);
        }
      } catch {
        if (active) {
          setBookedHours([]);
          setHoursLoading(false);
        }
      }
    }

    getBooked();

    return () => {
      active = false;
    };
  }, [stadium, date]);

  async function loadMoreReviews() {
    setLoadingMore(true);
    await new Promise((resolve) => setTimeout(resolve, 150));
    const nextPage = reviewsPage + 1;
    const start = (nextPage - 1) * REVIEWS_PAGE_SIZE;
    const nextItems = mockReviews.slice(start, start + REVIEWS_PAGE_SIZE);
    setReviews((prev) => [...prev, ...nextItems]);
    setReviewsPage(nextPage);
    setLoadingMore(false);
  }

  return {
    stadium,
    bookedHours,
    hoursLoading,
    reviews,
    reviewsTotal,
    loading,
    loadingMore,
    loadMoreReviews,
  };
}