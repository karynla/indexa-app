import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import { isAuthenticated } from "./services/api";

// Pages
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import PatientDetail from "./pages/PatientDetail";
import PatientsList from "./pages/PatientsList";
import RecordDetail from "./pages/RecordDetail";

// Private Route Component
const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Private Routes */}
        <Route
          path="/pacientes"
          element={
            <PrivateRoute>
              <PatientsList />
            </PrivateRoute>
          }
        />

        <Route
          path="/paciente/:id"
          element={
            <PrivateRoute>
              <PatientDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/record/new/:patientId"
          element={
            <PrivateRoute>
              <RecordDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/record/:id"
          element={
            <PrivateRoute>
              <RecordDetail />
            </PrivateRoute>
          }
        />

        {/* Catch-all - Redirect to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
