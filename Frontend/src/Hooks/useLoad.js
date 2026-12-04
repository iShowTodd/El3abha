import { useCallback, useEffect, useState } from "react";

// Runs `load()` (an async function) and keeps its result.
// `load` must come from useCallback: when it changes, the data is loaded again.
//
//   const load = useCallback(() => getBookings(month), [month]);
//   const { data, error, loading, reload } = useLoad(load);
export default function useLoad(load) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(() => {
        if (active) setState((s) => ({ ...s, error: null, loading: true }));
        return load();
      })
      .then((data) => active && setState({ data, error: null, loading: false }))
      .catch((error) => active && setState((s) => ({ ...s, error, loading: false })));
    return () => {
      active = false;
    };
  }, [load, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return { ...state, reload };
}
