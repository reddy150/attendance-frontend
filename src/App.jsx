
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AddStudent from "./pages/AddStudent";
import AddTeacher from "./pages/AddTeacher";
import AddCourse from "./pages/AddCourse";
import MarkAttendance from "./pages/MarkAttendance";
import EnrollStudent from "./pages/EnrollStudent";
import StudentDashboard from "./pages/StudentDashboard";
import Reports from "./pages/Reports";
import MonthlyReport from "./pages/MonthlyReport";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-student" element={<AddStudent />} />
        <Route path="/admin/add-teacher" element={<AddTeacher />} />
        <Route path="/admin/add-course" element={<AddCourse />} />
        <Route path="/admin/mark-attendance" element={<MarkAttendance />} />
        <Route path="/admin/enroll-student" element={<EnrollStudent />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/monthly-report" element={<MonthlyReport />} />
        <Route path="/student" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
