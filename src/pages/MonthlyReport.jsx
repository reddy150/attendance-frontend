
import { useState, useEffect } from "react";
import axios from "axios";

export default function MonthlyReport() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [studentName, setStudentName] = useState("");

  const token = localStorage.getItem("token");

  const months = [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" }
  ];

  useEffect(() => {
    axios.get("https://attendance-backend-8slf.onrender.com//api/admin/students", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStudents(res.data));
  }, []);

  const loadReport = async () => {
    if (!selectedStudent || !selectedMonth) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://attendance-backend-8slf.onrender.com//api/attendance/monthly/${selectedStudent}?month=${selectedMonth}&year=${selectedYear}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRecords(res.data);
      const student = students.find(s => s._id === selectedStudent);
      setStudentName(student?.name || "");
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const getStatusColor = (status) => {
    if (status === "present") return "bg-green-100 text-green-600";
    if (status === "absent") return "bg-red-100 text-red-600";
    if (status === "late") return "bg-yellow-100 text-yellow-600";
    return "bg-gray-100 text-gray-600";
  };

  const getStatusIcon = (status) => {
    if (status === "present") return "✅";
    if (status === "absent") return "❌";
    if (status === "late") return "🕐";
    return "❓";
  };

  const totalPresent = records.filter(r => r.status === "present").length;
  const totalAbsent = records.filter(r => r.status === "absent").length;
  const totalLate = records.filter(r => r.status === "late").length;
  const percentage = records.length > 0 ? ((totalPresent / records.length) * 100).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🎓 AttendanceApp</h1>
        <button
          onClick={() => window.location.href = "/admin"}
          className="bg-white text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">
          ← Back to Dashboard
        </button>
      </div>

      <div className="p-6 max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">📅 Monthly Attendance Report</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Select Student</label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                <option value="">-- Select Student --</option>
                {students.map(s => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Select Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                <option value="">-- Select Month --</option>
                {months.map(m => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Select Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                <option value="2024">2024</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
              </select>
            </div>
          </div>

          <button
            onClick={loadReport}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
            View Monthly Report
          </button>
        </div>

        {loading && <p className="text-gray-500 text-center">Loading...</p>}

        {!loading && records.length > 0 && (
          <div>
            {/* Summary */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-4 shadow text-center">
                <p className="text-2xl font-bold text-blue-600">{records.length}</p>
                <p className="text-gray-500 text-sm">Total Classes</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow text-center">
                <p className="text-2xl font-bold text-green-600">{totalPresent}</p>
                <p className="text-gray-500 text-sm">Present</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow text-center">
                <p className="text-2xl font-bold text-red-600">{totalAbsent}</p>
                <p className="text-gray-500 text-sm">Absent</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow text-center">
                <p className={`text-2xl font-bold ${percentage >= 75 ? "text-green-600" : "text-red-600"}`}>{percentage}%</p>
                <p className="text-gray-500 text-sm">Percentage</p>
              </div>
            </div>

            {/* Day by Day */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">
                📋 {studentName}'s Attendance
              </h3>
              <div className="flex flex-col gap-2">
                {records.map((record, index) => (
                  <div key={index} className="flex items-center justify-between border rounded-lg px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-700">
                        {new Date(record.date).toDateString()}
                      </p>
                      <p className="text-sm text-gray-500">{record.courseName}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${getStatusColor(record.status)}`}>
                      {getStatusIcon(record.status)} {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!loading && records.length === 0 && selectedStudent && selectedMonth && (
          <div className="bg-white rounded-2xl p-6 shadow text-center text-gray-500">
            No attendance records found for this month.
          </div>
        )}
      </div>
    </div>
  );
}
