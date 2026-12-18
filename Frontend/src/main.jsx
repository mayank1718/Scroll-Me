import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./features/auth/Auth.context";
import { ReelContextProvider } from "./features/reels/Reels.Context";
import { FollowProvider } from "./features/Follow/folllow.context";
import { OtherUserContextProvider } from './features/otherUser/otherUser.context.jsx';


createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <OtherUserContextProvider>
      <ReelContextProvider>
        <FollowProvider>
          <App />
        </FollowProvider>
      </ReelContextProvider>
    </OtherUserContextProvider>
  </AuthProvider>,
);
