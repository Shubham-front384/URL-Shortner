import { createContext, useState } from "react";

export const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const value = {
    url,
    setUrl,
    loading,
    setLoading,
  };

  return (
    <ApiContext.Provider value={ value }>
      {children}
    </ApiContext.Provider>
  )
}
