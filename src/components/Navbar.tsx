import type {JSX} from 'react';
import { Link, useNavigate } from "react-router-dom";

const Navbar = (): JSX.Element => {
  const navigate = useNavigate();

  const handleLogout = ():void => {
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">Task Manager</h1>

      <div className="flex gap-6 items-center">
        <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
        <Link to="/tasks" className="hover:text-gray-300">Tasks</Link>
        <Link to="/profile" className="hover:text-gray-300">Profile</Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
