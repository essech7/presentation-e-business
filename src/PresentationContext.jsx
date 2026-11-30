import { createContext, useContext } from 'react';

export const PresentationContext = createContext(null);
export const usePresentation = () => useContext(PresentationContext);
