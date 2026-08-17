import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./features/auth/Auth.context";
import { ReelContextProvider } from "./features/reels/Reels.Context";


createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ReelContextProvider>
        <App />
    </ReelContextProvider>
  </AuthProvider>,
);
