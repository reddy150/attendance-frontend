
import { useState, useEffect } from "react";
import axios from "axios";

export default function StudentDashboard() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`https://attendance-backend-8slf.onrender.com//api/attendance/student/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setAttendance(res.data);
      setLoading(false);
    }).catch(err => {
      console.log(err);
      setLoading(false);
    });
  }, []);

  const getColor = (percentage) => {
    if (percentage >= 75) return "text-green-600";
    if (percentage >= 50) return "text-yellow-500";
    return "text-red-600";
  };

  const getBg = (percentage) => {
    if (percentage >= 75) return "bg-green-100";
    if (percentage >= 50) return "bg-yellow-100";
    return "bg-red-100";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🎓 AttendanceApp</h1>
        <div className="flex items-center gap-4">
          <span>Welcome, {user?.name}</span>
          <button
            onClick={() => { localStorage.clear(); window.location.href = "/"; }}
            className="bg-white text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">📊 My Attendance</h2>

        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && attendance.length === 0 && (
          <div className="bg-white rounded-2xl p-6 shadow text-center text-gray-500">
            No attendance records found yet.
          </div>
        )}

        <div className="flex flex-col gap-4">
          {attendance.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-700">{item.course.name}</h3>
                  <p className="text-sm text-gray-500">Code: {item.course.code}</p>
                </div>
                <div className={`text-3xl font-bold ${getColor(item.percentage)}`}>
                  {item.percentage}%
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${item.percentage >= 75 ? "bg-green-500" : item.percentage >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>

              <div className="mt-3 flex gap-4 text-sm">
                <span className="text-green-600 font-medium">✅ Present: {item.present}</span>
                <span className="text-red-600 font-medium">❌ Absent: {item.total - item.present}</span>
                <span className="text-gray-600 font-medium">📚 Total: {item.total}</span>
              </div>

              {/* Warning */}
              {item.percentage < 75 && (
                <div className="mt-3 bg-red-100 text-red-600 p-2 rounded-lg text-sm">
                  ⚠️ Your attendance is below 75%! Please attend more classes.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}