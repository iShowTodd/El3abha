import { useState, useEffect } from "react";

import { mockStadiums } from "../Data/MockStadiums.js"; //API

export default function useStadiums() {
  const [stadiums, setStadiums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function getStadiums() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 150));
        if (active) {
          setStadiums(mockStadiums);
          setLoading(false);
        }
      } catch {
        if (active) {
          setError(true);
          setLoading(false);
        }
      }
    }

    getStadiums();

    return () => {
      active = false;
    };
  }, []);

  return { stadiums, loading, error };
}
