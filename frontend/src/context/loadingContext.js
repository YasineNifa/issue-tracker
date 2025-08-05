import { createContext } from "react";

const LoadingContext = createContext({
  setLoading: () => {},
});

export default LoadingContext;
