
import { useState, useEffect } from "react";
import axios from "axios";

export default function EnrollStudent() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("https://attendance-backend-8slf.onrender.com//api/courses/", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setCourses(res.data)).catch(err => console.log(err));

    axios.get("https://attendance-backend-8slf.onrender.com//api/admin/students", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStudents(res.data)).catch(err => console.log(err));
  }, []);

  const handleEnroll = async () => {
    if (!selectedCourse || !selectedStudent) {
      setError("❌ Please select both course and student!");
      return;
    }
    try {
      await axios.post(`https://attendance-backend-8slf.onrender.com//api/courses/${selectedCourse}/enroll`, {
        studentId: selectedStudent
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("✅ Student enrolled successfully!");
      setError("");
    } catch (err) {
      setError("❌ " + (err.response?.data?.msg || "Error enrolling student"));
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🎓 AttendanceApp</h1>
        <button
          onClick={() => window.location.href = "/admin"}
          className="bg-white text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">
          ← Back to Dashboard
        </button>
      </div>

      <div className="p-6 max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">📚 Enroll Student in Course</h2>

          {message && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">{message}</div>}
          {error && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">{error}</div>}

          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Select Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                <option value="">-- Select a Course --</option>
                {courses.map(c => (
                  <option key={c._id} value={c._id}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Select Student</label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                <option value="">-- Select a Student --</option>
                {students.map(s => (
                  <option key={s._id} value={s._id}>{s.name} ({s.rollNo})</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleEnroll}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              Enroll Student
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
