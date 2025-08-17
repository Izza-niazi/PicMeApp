import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";

import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import NotFound from "./components/NotFound";
import VerificationScreen from "./screens/VerificationScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";
import PasswordChangedScreen from "./screens/PasswordChangedScreen";
import NewPasswordScreen from "./screens/NewPasswordScreen";
import ChooseLocationScreen from "./screens/ChooseLocationScreen";
import "leaflet/dist/leaflet.css";
import PhotographerSearchScreen from "./screens/PhotographerSearchScreen";
import PhotographerProfile from "./components/PhotographerProfile";
import CheckoutScreen from "./screens/CheckoutScreen";
import ScheduleScreen from "./screens/ScheduleScreen";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <WelcomeScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <SignupScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/verification"
          element={
            <PublicRoute>
              <VerificationScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/forgotpassword"
          element={
            <PublicRoute>
              <ForgotPasswordScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/newpassword"
          element={
            <PublicRoute>
              <NewPasswordScreen />
            </PublicRoute>
          }
        />

        {/* Private routes */}
        <Route
          path="/chooselocation"
          element={
            <PrivateRoute>
              <ChooseLocationScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/searchphotographer"
          element={
            <PrivateRoute>
              <PhotographerSearchScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/photographer/:id"
          element={
            <PrivateRoute>
              <PhotographerProfile />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <CheckoutScreen />
            </PrivateRoute>
          }
        />

        <Route
          path="/schedule"
          element={
            <PrivateRoute>
              <ScheduleScreen />
            </PrivateRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
