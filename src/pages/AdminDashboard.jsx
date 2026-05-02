
export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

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

      {/* Stats */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow text-center">
          <h2 className="text-4xl font-bold text-blue-600">0</h2>
          <p className="text-gray-500 mt-2">Total Students</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow text-center">
          <h2 className="text-4xl font-bold text-green-600">0</h2>
          <p className="text-gray-500 mt-2">Total Teachers</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow text-center">
          <h2 className="text-4xl font-bold text-purple-600">0</h2>
          <p className="text-gray-500 mt-2">Total Courses</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => window.location.href = "/admin/add-student"}
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              ➕ Add Student
            </button>
            <button
              onClick={() => window.location.href = "/admin/add-teacher"}
              className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
              ➕ Add Teacher
            </button>
            <button
              onClick={() => window.location.href = "/admin/add-course"}
              className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
              ➕ Add Course
            </button>
            <button
              onClick={() => window.location.href = "/admin/enroll-student"}
              className="bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700">
              📚 Enroll Student
            </button>
            <button
              onClick={() => window.location.href = "/admin/mark-attendance"}
              className="bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700">
              📋 Mark Attendance
            </button>
            <button
              onClick={() => window.location.href = "/admin/reports"}
              className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
              📊 View Reports
            </button>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-lg font-bold text-gray-700 mb-4">System Info</h2>
          <div className="text-gray-600 flex flex-col gap-2">
            <p>👤 Role: <span className="font-semibold text-blue-600">Admin</span></p>
            <p>🏫 Department: <span className="font-semibold">{user?.department || "All"}</span></p>
            <p>📅 Date: <span className="font-semibold">{new Date().toDateString()}</span></p>
          </div>
        </div>
      </div>

    </div>
  );
}
