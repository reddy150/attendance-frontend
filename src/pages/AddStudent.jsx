
import { useState } from "react";
import axios from "axios";

export default function AddStudent() {
  const [form, setForm] = useState({
    name: "", email: "", password: "",
    department: "", rollNo: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("https://attendance-backend-8slf.onrender.com//api/auth/register", {
        ...form, role: "student"
      });
      setMessage("✅ Student added successfully!");
      setError("");
      setForm({ name: "", email: "", password: "", department: "", rollNo: "" });
    } catch (err) {
      setError("❌ Error adding student. Email may already exist.");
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
          <h2 className="text-2xl font-bold text-gray-700 mb-6">➕ Add New Student</h2>

          {message && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">{message}</div>}
          {error && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">{error}</div>}

          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Full Name</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Enter student name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input name="email" value={form.email} onChange={handleChange}
                placeholder="Enter email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange}
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Department</label>
              <input name="department" value={form.department} onChange={handleChange}
                placeholder="e.g. Computer Science"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Roll Number</label>
              <input name="rollNo" value={form.rollNo} onChange={handleChange}
                placeholder="e.g. CS2021001"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
            </div>

            <button onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              Add Student
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
