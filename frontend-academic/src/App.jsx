import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Department from "./pages/Department";
import Course from "./pages/Course";
import Semester from "./pages/Semester";
import Subject from "./pages/Subject";
import StaffManagement from "./pages/StaffManagement";
import FacultySubjectAssignment from "./pages/FacultySubjectAssignment";

import ProtectedRoute from "./pages/ProtectedRoute";




export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/departments" element={<ProtectedRoute><Department /></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute><Course /></ProtectedRoute>} />
        <Route path="/semesters" element={<ProtectedRoute><Semester /></ProtectedRoute>} />
        <Route path="/subjects" element={  <ProtectedRoute><Subject /></ProtectedRoute>} />
        <Route path="/staffmanagement" element={  <ProtectedRoute><StaffManagement /></ProtectedRoute>} />
        <Route path="/facultySubjectAssignment" element={  <ProtectedRoute><FacultySubjectAssignment /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
