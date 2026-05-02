
import { useState, useEffect } from "react";
import axios from "axios";

export default function MarkAttendance() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // Load all courses
  useEffect(() => {
    axios.get("https://attendance-backend-8slf.onrender.com//api/courses/", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setCourses(res.data));
  }, []);

  // Load students when course is selected
  useEffect(() => {
    if (selectedCourse) {
      axios.get(`https://attendance-backend-8slf.onrender.com//api/courses/${selectedCourse}/students`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        setStudents(res.data);
        const initial = {};
        res.data.forEach(s => initial[s._id] = "present");
        setAttendance(initial);
      });
    }
  }, [selectedCourse]);

  const handleStatus = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = async () => {
    try {
      const records = students.map(s => ({
        student: s._id,
        status: attendance[s._id] || "absent"
      }));

      await axios.post("https://attendance-backend-8slf.onrender.com//api/attendance/mark", {
        courseId: selectedCourse,
        date,
        records
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage("✅ Attendance marked successfully!");
      setError("");
    } catch (err) {
      setError("❌ " + (err.response?.data?.msg || "Error marking attendance"));
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🎓 AttendanceApp</h1>
        <button
          onClick={() => window.location.href = "/admin"}
          className="bg-white text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="p-6 max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">📋 Mark Attendance</h2>

          {message && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">{message}</div>}
          {error && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">{error}</div>}

          {/* Select Course */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Select Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            >
              <option value="">-- Select a Course --</option>
              {courses.map(c => (
                <option key={c._id} value={c._id}>{c.name} ({c.code})</option>
              ))}
            </select>
          </div>

          {/* Select Date */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Students List */}
          {students.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-3">Students</h3>
              <div className="flex flex-col gap-3">
                {students.map(s => (
                  <div key={s._id} className="flex items-center justify-between border rounded-lg px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-700">{s.name}</p>
                      <p className="text-sm text-gray-500">{s.rollNo}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatus(s._id, "present")}
                        className={`px-3 py-1 rounded-lg text-sm font-semibold ${attendance[s._id] === "present" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-600"}`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleStatus(s._id, "absent")}
                        className={`px-3 py-1 rounded-lg text-sm font-semibold ${attendance[s._id] === "absent" ? "bg-red-600 text-white" : "bg-gray-200 text-gray-600"}`}
                      >
                        Absent
                      </button>
                      <button
                        onClick={() => handleStatus(s._id, "late")}
                        className={`px-3 py-1 rounded-lg text-sm font-semibold ${attendance[s._id] === "late" ? "bg-yellow-500 text-white" : "bg-gray-200 text-gray-600"}`}
                      >
                        Late
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSubmit}
                className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Submit Attendance
              </button>
            </div>
          )}

          {selectedCourse && students.length === 0 && (
            <p className="text-gray-500 text-center mt-4">No students enrolled in this course yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
