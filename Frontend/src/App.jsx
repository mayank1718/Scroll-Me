import React from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./App.routes";
import { AuthProvider } from "./features/auth/Auth.context";
import { ReelContextProvider } from "./features/reels/Reels.Context";

const App = () => {
  return (
    <AuthProvider>
      <ReelContextProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </ReelContextProvider>
    </AuthProvider>
  );
};

export default App;
