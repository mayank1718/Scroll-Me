import React, { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./App.routes";
import { useAuth } from "./features/auth/hooks/useAuth";

const App = () => {
  const { handleGet } = useAuth();

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export default App;
