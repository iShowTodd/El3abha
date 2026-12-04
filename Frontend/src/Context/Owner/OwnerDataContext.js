import { createContext, useContext } from 'react';

export const OwnerDataContext = createContext(null);
export const useOwnerData = () => useContext(OwnerDataContext);
