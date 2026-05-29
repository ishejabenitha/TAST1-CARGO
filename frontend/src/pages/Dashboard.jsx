import { Link, Outlet } from "react-router-dom";

function Dashboard() {

  return (

    <div className="flex flex-col min-h-screen">

      {/* TOP NAVBAR */}
      <div className="bg-blue-700 text-white p-4 flex justify-between items-center shadow">

        <h1 className="text-2xl font-bold">
          Furniture Management System
        </h1>

        <div className="space-x-4">

          <Link to="/dashboard/home" className="hover:text-yellow-300">
            Home
          </Link>

          <Link to="/dashboard/furniture" className="hover:text-yellow-300">
            Furniture
          </Link>

          <Link to="/dashboard/import" className="hover:text-yellow-300">
            Import
          </Link>

          <Link to="/dashboard/export" className="hover:text-yellow-300">
            Export
          </Link>

          <Link to="/dashboard/managers" className="hover:text-yellow-300">
            Managers
          </Link>

        </div>

      </div>

      {/* BODY */}
      <div className="flex flex-1">

        {/* SIDEBAR */}
        <div className="w-64 bg-gray-800 text-white p-5">

          <h2 className="text-xl font-bold mb-6">
            Dashboard
          </h2>

          <div className="space-y-3">

            <Link
              to="/dashboard/home"
              className="block bg-gray-700 p-3 rounded hover:bg-blue-600"
            >
              Home
            </Link>

            <Link
              to="/dashboard/furniture"
              className="block bg-gray-700 p-3 rounded hover:bg-blue-600"
            >
              Furniture
            </Link>

            <Link
              to="/dashboard/import"
              className="block bg-gray-700 p-3 rounded hover:bg-blue-600"
            >
              Import
            </Link>

            <Link
              to="/dashboard/export"
              className="block bg-gray-700 p-3 rounded hover:bg-blue-600"
            >
              Export
            </Link>

            <Link
              to="/dashboard/managers"
              className="block bg-gray-700 p-3 rounded hover:bg-blue-600"
            >
              Managers
            </Link>

          </div>

        </div>

        {/* CONTENT */}
        <div className="flex-1 bg-gray-100 p-6">

          <Outlet />

        </div>

      </div>

      {/* FOOTER */}
      <footer className="bg-blue-700 text-white text-center p-4">

        © 2026 Furniture Management System | All Rights Reserved

      </footer>

    </div>
  );
}

export default Dashboard;