import { Routes, Route, Navigate } from "react-router-dom"
import AppLayout from "../components/layout/AppLayout"
import ProtectedRoute from "../components/layout/ProtectedRoute"
import Login from "../pages/Login"
import SignUp from "../pages/SignUp"
import Dashboard from "../pages/Dashboard"
import ApplicationList from "../pages/ApplicationList"
import AddApplication from "../pages/AddApplication"
import ApplicationDetail from "../pages/ApplicationDetail"
import EditApplication from "../pages/EditApplication"
import Reminders from "../pages/Reminders"
import Profile from "../pages/Profile"

function ProtectedLayout({ children }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
      <Route path="/applications" element={<ProtectedLayout><ApplicationList /></ProtectedLayout>} />
      <Route path="/applications/new" element={<ProtectedLayout><AddApplication /></ProtectedLayout>} />
      <Route path="/applications/:id" element={<ProtectedLayout><ApplicationDetail /></ProtectedLayout>} />
      <Route path="/applications/:id/edit" element={<ProtectedLayout><EditApplication /></ProtectedLayout>} />
      <Route path="/reminders" element={<ProtectedLayout><Reminders /></ProtectedLayout>} />
      <Route path="/profile" element={<ProtectedLayout><Profile /></ProtectedLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}