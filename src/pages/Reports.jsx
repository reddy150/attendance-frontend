import { useState, useEffect } from "react";
import axios from "axios";

export default function Reports() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [report, setReport] = useState([]);
  const [monthlyRecords, setMonthlyRecords] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overall");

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
    }).then(res => {
      setStudents(res.data);
      setFilteredStudents(res.data);
    });
  }, []);

  // Search filter
  useEffect(() => {
    if (searchQuery === "") {
      setFilteredStudents(students);
    } else {
      setFilteredStudents(
        students.filter(s =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.rollNo?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, students]);

  const loadStudent = async (student) => {
    setSelectedStudent(student);
    setLoading(true);
    setReport([]);
    setMonthlyRecords([]);
    try {
      const res = await axios.get(
        `https://attendance-backend-8slf.onrender.com//api/attendance/student/${student._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReport(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const loadMonthly = async () => {
    if (!selectedStudent || !selectedMonth) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://attendance-backend-8slf.onrender.com//api/attendance/monthly/${selectedStudent._id}?month=${selectedMonth}&year=${selectedYear}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMonthlyRecords(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const getColor = (percentage) => {
    if (percentage >= 75) return "text-green-600";
    if (percentage >= 50) return "text-yellow-500";
    return "text-red-600";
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

  const totalPresent = monthlyRecords.filter(r => r.status === "present").length;
  const totalAbsent = monthlyRecords.filter(r => r.status === "absent").length;
  const percentage = monthlyRecords.length > 0 ? ((totalPresent / monthlyRecords.length) * 100).toFixed(1) : 0;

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

      <div className="p-6 max-w-4xl mx-auto">

        {/* Search */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">🔍 Search Student</h2>
          <input
            type="text"
            placeholder="Type student name or roll number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
          />

          {/* Search Results */}
          {searchQuery && (
            <div className="mt-3 border rounded-lg overflow-hidden">
              {filteredStudents.length === 0 ? (
                <p className="p-3 text-gray-500 text-center">No students found</p>
              ) : (
                filteredStudents.map(s => (
                  <div
                    key={s._id}
                    onClick={() => { loadStudent(s); setSearchQuery(""); }}
                    className="flex items-center justify-between px-4 py-3 hover:bg-blue-50 cursor-pointer border-b"
                  >
                    <div>
                      <p className="font-medium text-gray-700">{s.name}</p>
                      <p className="text-sm text-gray-500">{s.rollNo} • {s.department}</p>
                    </div>
                    <span className="text-blue-600 text-sm">View →</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Student Report */}
        {selectedStudent && (
          <div>
            {/* Student Info */}
            <div className="bg-blue-700 text-white rounded-2xl shadow p-6 mb-6">
              <h3 className="text-xl font-bold">{selectedStudent.name}</h3>
              <p className="text-blue-200">Roll No: {selectedStudent.rollNo}</p>
              <p className="text-blue-200">Department: {selectedStudent.department}</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab("overall")}
                className={`px-4 py-2 rounded-lg font-semibold ${activeTab === "overall" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}>
                📊 Overall
              </button>
              <button
                onClick={() => setActiveTab("monthly")}
                className={`px-4 py-2 rounded-lg font-semibold ${activeTab === "monthly" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}>
                📅 Monthly
              </button>
            </div>

            {/* Overall Tab */}
            {activeTab === "overall" && (
              <div>
                {loading && <p className="text-gray-500 text-center">Loading...</p>}
                {!loading && report.length === 0 && (
                  <div className="bg-white rounded-2xl p-6 shadow text-center text-gray-500">
                    No attendance records found.
                  </div>
                )}
                <div className="flex flex-col gap-4">
                  {report.map((item, index) => (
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
                      {item.percentage < 75 && (
                        <div className="mt-3 bg-red-100 text-red-600 p-2 rounded-lg text-sm">
                          ⚠️ Below 75% attendance!
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Monthly Tab */}
            {activeTab === "monthly" && (
              <div>
                <div className="bg-white rounded-2xl shadow p-6 mb-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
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
                    onClick={loadMonthly}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
                    View Monthly Report
                  </button>
                </div>

                {/* Monthly Summary */}
                {monthlyRecords.length > 0 && (
                  <div>
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="bg-white rounded-2xl p-4 shadow text-center">
                        <p className="text-2xl font-bold text-blue-600">{monthlyRecords.length}</p>
                        <p className="text-gray-500 text-sm">Total</p>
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
                      <h3 className="text-lg font-bold text-gray-700 mb-4">📋 Day by Day</h3>
                      <div className="flex flex-col gap-2">
                        {monthlyRecords.map((record, index) => (
                          <div key={index} className="flex items-center justify-between border rounded-lg px-4 py-3">
                            <div>
                              <p className="font-medium text-gray-700">{new Date(record.date).toDateString()}</p>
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

                {monthlyRecords.length === 0 && selectedMonth && !loading && (
                  <div className="bg-white rounded-2xl p-6 shadow text-center text-gray-500">
                    No records found for this month.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}