
import { useState } from "react";
import axios from "axios";

export default function AddCourse() {
  const [form, setForm] = useState({
    name: "", code: "", department: "", semester: "",
    scheduleDay: "", scheduleTime: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("https://attendance-backend-8slf.onrender.com//api/courses/add", {
        name: form.name,
        code: form.code,
        department: form.department,
        semester: form.semester,
        schedule: {
          days: [form.scheduleDay],
          time: form.scheduleTime
        }
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("✅ Course added successfully!");
      setError("");
      setForm({ name: "", code: "", department: "", semester: "", scheduleDay: "", scheduleTime: "" });
    } catch (err) {
      setError("❌ Error adding course. Code may already exist.");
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

      {/* Form */}
      <div className="p-6 max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">➕ Add New Course</h2>

          {message && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">{message}</div>}
          {error && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">{error}</div>}

          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Course Name</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="e.g. Data Structures"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Course Code</label>
              <input name="code" value={form.code} onChange={handleChange}
                placeholder="e.g. CS301"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Department</label>
              <input name="department" value={form.department} onChange={handleChange}
                placeholder="e.g. Computer Science"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Semester</label>
              <input name="semester" type="number" value={form.semester} onChange={handleChange}
                placeholder="e.g. 3"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Schedule Day</label>
              <input name="scheduleDay" value={form.scheduleDay} onChange={handleChange}
                placeholder="e.g. Monday"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Schedule Time</label>
              <input name="scheduleTime" value={form.scheduleTime} onChange={handleChange}
                placeholder="e.g. 10:00 AM"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>

            <button onClick={handleSubmit}
              className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition">
              Add Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
