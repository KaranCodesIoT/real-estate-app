import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import ProfessionalProfile from "./pages/profiles/ProfessionalProfile";
import Professionals from "./pages/profiles/Professionals";
import ClientDashboard from "./pages/dashboard/ClientDashboard";
import ProfessionalDashboard from "./pages/dashboard/ProfessionalDashboard";
import PostJob from "./pages/PostJob";
import Jobs from "./pages/Jobs";
import MyJobs from "./pages/MyJobs";
import Applicants from "./pages/Applicants";
import Suggestions from "./pages/Suggestions";
import ProtectedRoute from "./components/ProtectedRoute";
import Messages from "./pages/Message";
import RegisterForm from "./pages/Register/RegisterForm";

import Home from "./pages/Home";
import Login from "./pages/Login";
// import Register from "./pages/Register";
import Services from "./pages/Services";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/services" element={<Services />} />
          <Route path="/profile/:id" element={<ProfessionalProfile />} />
          <Route path="/professionals" element={<Professionals />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
          <Route
            path="/dashboard/professional"
            element={<ProfessionalDashboard />}
          />
          <Route path="/applicants" element={<Applicants />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route
            path="/dashboard/client"
            element={
              <ProtectedRoute allowedRoles={["client"]}>
                <ClientDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/professional"
            element={
              <ProtectedRoute allowedRoles={["professional"]}>
                <ProfessionalDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post-job"
            element={
              <ProtectedRoute allowedRoles={["client"]}>
                <PostJob />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs"
            element={
              <ProtectedRoute allowedRoles={["professional"]}>
                <Jobs />
              </ProtectedRoute>
            }
          />
          <Route path="/messages" element={<Messages />} />
          <Route path="/professional/:id" element={<ProfessionalProfile />} />
          <Route path="/register" element={<RegisterForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
