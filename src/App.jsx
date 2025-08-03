import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from "./pages/login";
import OrganizationDashboard from "./pages/org_dashboard";
import CitizenDashboard from "./pages/citized_dashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Login page */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Organization dashboard */}
        <Route path="/org" element={<OrganizationDashboard />} />
        
        {/* Citizen dashboard */}
        <Route path="/citizen" element={<CitizenDashboard />} />
        
        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;