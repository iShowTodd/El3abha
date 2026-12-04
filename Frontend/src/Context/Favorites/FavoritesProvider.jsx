import { useCallback, useEffect, useMemo, useState } from "react";
import { FavoritesContext } from "./FavoritesContext.js";
import { useAuth } from "../Auth/AuthContext.js";

import { mockFavoriteIds } from "../../Data/MockStadiums.js"; //API

const userFavoritesStore = {
  1: [...mockFavoriteIds],
};

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [loadedForUserId, setLoadedForUserId] = useState(null);

  const loading = Boolean(userId) && loadedForUserId !== userId;

  useEffect(() => {
    let active = true;

    async function loadFavorites() {
      await Promise.resolve();
      if (!active) return;

      if (!userId) {
        setFavoriteIds([]);
        setLoadedForUserId(null);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 150));

      if (active) {
        setFavoriteIds([...(userFavoritesStore[userId] ?? [])]);
        setLoadedForUserId(userId);
      }
    }

    loadFavorites();

    return () => {
      active = false;
    };
  }, [userId]);

  const toggleFavorite = useCallback(
    async (stadiumId) => {
      if (!userId) return;

      const currentList = userFavoritesStore[userId] ?? [];
      const alreadySaved = currentList.includes(stadiumId);
      const nextList = alreadySaved
        ? currentList.filter((id) => id !== stadiumId)
        : [...currentList, stadiumId];

      userFavoritesStore[userId] = nextList;
      setFavoriteIds(nextList);

      await new Promise((resolve) => setTimeout(resolve, 100));
    },
    [userId]
  );

  const value = useMemo(
    () => ({ favoriteIds, toggleFavorite, loading }),
    [favoriteIds, toggleFavorite, loading]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}