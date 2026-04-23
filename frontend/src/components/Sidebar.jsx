import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <div className="w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white h-screen p-5">
      <h2 className="text-xl font-bold mb-6">Grievance System</h2>

      <ul className="space-y-4">
        <li className="cursor-pointer hover:text-gray-200">Dashboard</li>
        <li className="cursor-pointer hover:text-gray-200">My Complaints</li>
      </ul>

      <button
        onClick={logout}
        className="mt-10 bg-red-500 px-4 py-2 rounded w-full"
      >
        Logout
      </button>
    </div>
  );
}